from django.db import transaction
from rest_framework import serializers

from .models import (
    Category,
    Customer,
    CustomerAddress,
    CustomerProfile,
    Order,
    OrderItem,
    Product,
)


class CustomerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerProfile
        fields = "__all__"
        # The client doesn't send this: CustomerSerializer fills it in.
        read_only_fields = ["customer"]


class CustomerAddressSerializer(serializers.ModelSerializer):
    # Normally read only. We accept it so an update knows which address is meant.
    id = serializers.IntegerField(required=False)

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
        # An id must be one of this customer's own addresses, and used only once.
        allowed_ids = set()
        if self.instance is not None:
            allowed_ids = set(self.instance.addresses.values_list("id", flat=True))
        for address in addresses:
            if "id" in address:
                if address["id"] not in allowed_ids:
                    raise serializers.ValidationError(
                        f"Address {address['id']} does not belong to this customer, "
                        "or is listed twice."
                    )
                allowed_ids.remove(address["id"])

        # PATCH skips required checks, but every address must be complete.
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
            self.save_addresses(customer, addresses_data)
        return customer

    def save_addresses(self, customer, addresses_data):
        # With an id: update that address, so orders shipped to it keep their link.
        # Without an id: it is a new address.
        old_addresses = {address.id: address for address in customer.addresses.all()}
        for address_data in addresses_data:
            address = old_addresses.pop(address_data.pop("id", None), None)
            if address is None:
                address = CustomerAddress(customer=customer)
            for field, value in address_data.items():
                setattr(address, field, value)
            address.save()

        # Whatever is left was not in the new list, so remove it.
        for address in old_addresses.values():
            address.delete()


class CategorySerializer(serializers.ModelSerializer):
    # Only used to show categories inside a product.
    class Meta:
        model = Category
        fields = ["id", "category_name"]


class ProductSerializer(serializers.ModelSerializer):
    # Reading: show each category's id and name. It can't be changed from here.
    categories = CategorySerializer(many=True, read_only=True)
    # Writing: send the ids of categories that already exist, like [1, 3].
    category_ids = serializers.PrimaryKeyRelatedField(
        source="categories",
        queryset=Category.objects.all(),
        many=True,
        write_only=True,
        required=False,
    )

    class Meta:
        model = Product
        fields = "__all__"
        extra_kwargs = {"price": {"min_value": 0}}

    # No create() or update() needed: linking to rows that already exist is
    # something DRF can do by itself.


class OrderItemSerializer(serializers.ModelSerializer):
    # product is an id. The name is added so the client doesn't have to look it up.
    product_name = serializers.CharField(source="product.product_name", read_only=True)
    # sub_total is a property on the model, not a column, so we declare it here.
    sub_total = serializers.DecimalField(
        max_digits=12, decimal_places=2, read_only=True
    )

    class Meta:
        model = OrderItem
        fields = ["id", "product", "product_name", "quantity", "unit_price", "sub_total"]
        # The price comes from the product. The client must not choose it.
        read_only_fields = ["unit_price"]
        extra_kwargs = {"quantity": {"min_value": 1}}


class OrderSerializer(serializers.ModelSerializer):
    # Nested, because items are created and changed together with their order.
    # customer and shipping_address stay as ids: an order only points to them.
    items = OrderItemSerializer(many=True, allow_empty=False)

    class Meta:
        model = Order
        fields = "__all__"
        # Calculated from the items in save_items().
        read_only_fields = ["total_amount"]

    def validate_items(self, items):
        product_ids = []
        for item in items:
            # PATCH skips required checks, but every item must be complete.
            for field in ["product", "quantity"]:
                if field not in item:
                    raise serializers.ValidationError(
                        f"{field} is required for every item."
                    )
            product_ids.append(item["product"].id)

        if len(product_ids) != len(set(product_ids)):
            raise serializers.ValidationError(
                "Each product can only be listed once. Change its quantity instead."
            )
        return items

    def validate(self, attrs):
        # On PATCH a field may not be sent, so fall back to the saved value.
        customer = attrs.get("customer", getattr(self.instance, "customer", None))
        address = attrs.get(
            "shipping_address", getattr(self.instance, "shipping_address", None)
        )
        if address is not None and address.customer_id != customer.id:
            raise serializers.ValidationError(
                {"shipping_address": "This address belongs to a different customer."}
            )
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop("items")
        order = Order.objects.create(**validated_data)
        self.save_items(order, items_data)
        return order

    @transaction.atomic
    def update(self, instance, validated_data):
        # None means "not sent", so the items stay as they are.
        items_data = validated_data.pop("items", None)
        order = super().update(instance, validated_data)
        if items_data is not None:
            self.save_items(order, items_data)
        return order

    def save_items(self, order, items_data):
        # Match by product, so items that stay keep their id and original price.
        old_items = {item.product_id: item for item in order.items.all()}

        total = 0
        for item_data in items_data:
            product = item_data["product"]
            item = old_items.pop(product.id, None)
            if item is None:
                item = OrderItem(order=order, product=product, unit_price=product.price)
            item.quantity = item_data["quantity"]
            item.save()
            total += item.sub_total

        # Whatever is left was not in the new list, so remove it.
        for item in old_items.values():
            item.delete()

        order.total_amount = total
        order.save()
