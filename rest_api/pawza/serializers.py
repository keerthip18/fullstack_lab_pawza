from django.db import transaction
from rest_framework import serializers

from .models import Customer, CustomerProfile, CustomerAddress


class CustomerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerProfile
        fields = "__all__"
        # The client doesn't send this: CustomerSerializer fills it in.
        read_only_fields = ["customer"]


class CustomerAddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerAddress
        fields = "__all__"
        # The client doesn't send this: CustomerSerializer fills it in.
        read_only_fields = ["customer"]


class CustomerSerializer(serializers.ModelSerializer):
    # The name must match related_name="profile" in the model.
    # required=False means a customer can be sent without a profile.
    profile = CustomerProfileSerializer(required=False)
    # many=True because a customer can have several addresses.
    addresses = CustomerAddressSerializer(many=True, required=False)

    class Meta:
        model = Customer
        fields = "__all__"

    def validate_addresses(self, addresses):
        # PATCH skips required checks, but each address is saved as a new row,
        # so it must always be complete.
        for address in addresses:
            for field in ["address_type", "address_line1", "city"]:
                if field not in address:
                    raise serializers.ValidationError(
                        f"{field} is required for every address."
                    )
        return addresses

    # atomic: if one table fails to save, neither is saved.
    @transaction.atomic
    def create(self, validated_data):
        # Take these out, because Customer has no columns for them.
        profile_data = validated_data.pop("profile", None)
        addresses_data = validated_data.pop("addresses", [])

        customer = Customer.objects.create(**validated_data)
        if profile_data is not None:
            CustomerProfile.objects.create(customer=customer, **profile_data)
        for address_data in addresses_data:
            CustomerAddress.objects.create(customer=customer, **address_data)
        return customer

    @transaction.atomic
    def update(self, instance, validated_data):
        profile_data = validated_data.pop("profile", None)
        # None means "not sent", while [] means "remove all addresses".
        addresses_data = validated_data.pop("addresses", None)

        # Let DRF update the normal customer fields.
        customer = super().update(instance, validated_data)
        if profile_data is not None:
            # Updates the profile, or creates one if the customer has none yet.
            profile, _ = CustomerProfile.objects.update_or_create(
                customer=customer, defaults=profile_data
            )
            # Make sure the response shows the new profile.
            customer.profile = profile
        if addresses_data is not None:
            # The list that was sent replaces all the old addresses.
            customer.addresses.all().delete()
            for address_data in addresses_data:
                CustomerAddress.objects.create(customer=customer, **address_data)
        return customer
