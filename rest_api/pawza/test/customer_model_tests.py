import logging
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
from pawza.models import Customer

customers = [
    {
        "first_name": "Asha",
        "last_name": "Rao",
        "email": "asha@example.com",
        "phone_number": "5550000001",
    },
    {
        "first_name": "Ravi",
        "last_name": "Kumar",
        "email": "ravi@example.com",
        "phone_number": "5550000002",
    },
]


def create_customer(customers):
    for data in customers:
        # email is unique, so look up by it to avoid an error on re-runs.
        customer, created = Customer.objects.get_or_create(
            email=data["email"], defaults=data
        )
        print("Inserted" if created else "Already exists", customer.id, customer.email)

    print("Total customers:", Customer.objects.count())
    

def get_all_customers():
    return Customer.objects.all()


def get_customer(customer_id):
    # .first() gives None when no customer has this id.
    return Customer.objects.filter(id=customer_id).first()


def update_customer(customer_id, **changes):
    customer = get_customer(customer_id)
    if customer is None:
        return None

    for field, value in changes.items():
        setattr(customer, field, value)
    customer.save()
    return customer


def delete_customer(customer_id):
    customer = get_customer(customer_id)
    if customer is None:
        return False

    customer.delete()
    return True


if __name__ == "__main__":
    create_customer(customers)
    for customer in get_all_customers():
        print(customer.id, customer.first_name, customer.last_name, customer.email)

    # Uncomment the one you want to try:
    print(get_customer(1).email)
    print(update_customer(1, phone_number="5559999999").phone_number)
    #print(delete_customer(2)) 
