import os
import sys
from datetime import date
from pathlib import Path

import django

# Let this file run directly: make the project importable, then load Django.
BASE_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BASE_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()


# Models can only be imported after django.setup().
from pawza.models import Customer, CustomerProfile


def create_profile(customer_id, **data):
    customer = Customer.objects.filter(id=customer_id).first()
    if customer is None:
        return None

    # A customer can have only one profile, so return the existing one on re-runs.
    profile, created = CustomerProfile.objects.get_or_create(
        customer=customer, defaults=data
    )
    print("Inserted" if created else "Already exists", profile.id, customer.email)
    return profile


def get_all_profiles():
    # select_related loads each customer in the same query (a SQL JOIN).
    return CustomerProfile.objects.select_related("customer")


def get_profile(customer_id):
    # .first() gives None when this customer has no profile.
    return get_all_profiles().filter(customer_id=customer_id).first()


def update_profile(customer_id, **changes):
    profile = get_profile(customer_id)
    if profile is None:
        return None

    for field, value in changes.items():
        setattr(profile, field, value)
    profile.save()
    return profile


def delete_profile(customer_id):
    profile = get_profile(customer_id)
    if profile is None:
        return False

    # Deletes only the profile, the customer stays.
    profile.delete()
    return True


if __name__ == "__main__":
    create_profile(
        1,
        date_of_birth=date(1995, 4, 12),
        preferences={"hobbies": ["hiking"]},
    )

    # Each customer can have only one profile, so the second one needs its own customer.
    ravi, _ = Customer.objects.get_or_create(
        email="ravi@example.com",
        defaults={
            "first_name": "Ravi",
            "last_name": "Kumar",
            "phone_number": "5550000002",
        },
    )
    create_profile(
        ravi.id,
        date_of_birth=date(1992, 9, 30),
        preferences={"hobbies": ["cooking"]},
    )

    for profile in get_all_profiles():
        print(
            profile.id,
            profile.customer.first_name,
            profile.date_of_birth,
            profile.preferences,
        )

    # Uncomment the one you want to try:
    print(get_profile(1).preferences)
    print(update_profile(1, preferences={"hobbies": ["reading"]}).preferences)
    #print(delete_profile(1))
