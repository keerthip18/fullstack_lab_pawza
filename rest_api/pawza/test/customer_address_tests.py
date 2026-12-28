import os
import sys
from pathlib import Path

import django

# Let this file run directly: make the project importable, then load Django.
BASE_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BASE_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()


# Models can only be imported after django.setup().
from pawza.models import Customer, CustomerAddress


def create_address(customer_id, address_type, address_line1, **data):
    customer = Customer.objects.filter(id=customer_id).first()
    if customer is None:
        return None

    # A customer can have many addresses, so only skip one with the same type and line 1.
    address, created = CustomerAddress.objects.get_or_create(
        customer=customer,
        address_type=address_type,
        address_line1=address_line1,
        defaults=data,
    )
    print("Inserted" if created else "Already exists", address.id, address.address_type)
    return address


def get_all_addresses():
    # select_related loads each customer in the same query (a SQL JOIN).
    return CustomerAddress.objects.select_related("customer")


def get_customer_addresses(customer_id):
    # Can return many rows, so there is no .first() here.
    return get_all_addresses().filter(customer_id=customer_id)


def get_address(address_id):
    # .first() gives None when no address has this id.
    return get_all_addresses().filter(id=address_id).first()


def update_address(address_id, **changes):
    address = get_address(address_id)
    if address is None:
        return None

    for field, value in changes.items():
        setattr(address, field, value)
    address.save()
    return address


def delete_address(address_id):
    address = get_address(address_id)
    if address is None:
        return False

    # Deletes only the address, the customer stays.
    address.delete()
    return True


if __name__ == "__main__":
    home = create_address(
        1,
        CustomerAddress.AddressType.HOME,
        "12 Lake Road",
        address_line2="Flat 4B",
        city="Pune",
        state="Maharashtra",
        zip_code="411001",
    )
    billing = create_address(
        1,
        CustomerAddress.AddressType.BILLING,
        "88 Market Street",
        city="Mumbai",
        state="Maharashtra",
        zip_code="400001",
    )

    for address in get_customer_addresses(1):
        print(
            address.id,
            address.customer.first_name,
            address.address_type,
            address.address_line1,
            address.city,
            address.zip_code,
        )

    # Uncomment the one you want to try:
    print(get_address(home.id).city)
    print(update_address(home.id, city="Nashik").city)
    # print(delete_address(billing.id))
