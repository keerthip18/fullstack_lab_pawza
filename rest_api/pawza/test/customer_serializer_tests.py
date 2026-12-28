import os
import sys
from pathlib import Path

import django

# Let this file run directly: make the project importable, then load Django.
BASE_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BASE_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()


# Models and serializers can only be imported after django.setup().
from pawza.models import Customer
from pawza.serializers import CustomerSerializer


def get_all_customers():
    customers = Customer.objects.all()
    # many=True because we are passing many customers, not one.
    serializer = CustomerSerializer(customers, many=True)
    return serializer.data


def get_customer(customer_id):
    # .first() gives None when no customer has this id.
    customer = Customer.objects.filter(id=customer_id).first()
    if customer is None:
        return None

    # No many=True here because we are passing a single customer.
    serializer = CustomerSerializer(customer)
    return serializer.data


def create_customer(data):
    # data= means this is incoming data that must be checked first.
    serializer = CustomerSerializer(data=data)
    if not serializer.is_valid():
        print("Not saved:", serializer.errors)
        return None

    # save() inserts a new row in the database.
    serializer.save()
    return serializer.data




if __name__ == "__main__":
    for customer in get_all_customers():
        print(customer)

    print(get_customer(1))
    print(get_customer(999))  # No such customer, so this prints None.

    # email is unique, so running this file again prints an error instead of saving.
    print(
        create_customer(
            {
                "first_name": "Meera",
                "last_name": "Nair",
                "email": "meera@example.com",
                "phone_number": "5550000003",
            }
        )
    )
