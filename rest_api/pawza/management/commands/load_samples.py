"""Adds the Apple store sample data: python manage.py load_samples

Safe to run again: it skips anything that already exists, and it never changes
or deletes rows.
"""
import json
from pathlib import Path

from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils.dateparse import parse_datetime

from pawza.models import (
    Category,
    Customer,
    CustomerAddress,
    CustomerProfile,
    Order,
    OrderItem,
    Product,
)

# parents[2] is the pawza folder: commands -> management -> pawza.
DATA_FILE = Path(__file__).resolve().parents[2] / "sample_data.json"


# Django finds this file by its name, and runs handle().
class Command(BaseCommand):
    help = "Adds the sample categories, products, customers and orders."

    # atomic: if anything fails, nothing is saved.
    @transaction.atomic
    def handle(self, *args, **options):
        data = json.loads(DATA_FILE.read_text(encoding="utf-8"))

        # Parents first: an order needs its customer and products to exist.
        self.load("categories", data["categories"], self.add_category)
        self.load("products", data["products"], self.add_product)
        self.load("customers", data["customers"], self.add_customer)
        self.load("orders", data["orders"], self.add_order)

    def load(self, name, rows, add):
        # Each add_... function returns True if it added a row.
        added = sum(add(row) for row in rows)
        self.stdout.write(f"{name}: {added} added, {len(rows) - added} already there")

    # The file has no ids, because they differ between databases. Rows are found
    # by something unique instead: a name, sku, email or order number.

    def add_category(self, row):
        _, created = Category.objects.get_or_create(
            category_name=row["category_name"],
            defaults={"description": row["description"]},
        )
        return created

    def add_product(self, row):
        category_names = row.pop("categories")
        product, created = Product.objects.get_or_create(sku=row["sku"], defaults=row)
        if created:
            # This fills in the product_category table.
            product.categories.set(
                Category.objects.filter(category_name__in=category_names)
            )
        return created

    def add_customer(self, row):
        profile = row.pop("profile")
        addresses = row.pop("addresses")
        customer, created = Customer.objects.get_or_create(
            email=row["email"], defaults=row
        )
        if created:
            if profile is not None:
                CustomerProfile.objects.create(customer=customer, **profile)
            for address in addresses:
                CustomerAddress.objects.create(customer=customer, **address)
        return created

    def add_order(self, row):
        if Order.objects.filter(order_number=row["order_number"]).exists():
            return False

        customer = Customer.objects.get(email=row["customer"])
        shipping_address = None
        if row["shipping_address"] is not None:
            shipping_address = customer.addresses.filter(
                **row["shipping_address"]
            ).first()

        order = Order.objects.create(
            customer=customer,
            order_number=row["order_number"],
            order_date=parse_datetime(row["order_date"]),
            order_status=row["order_status"],
            total_amount=row["total_amount"],
            shipping_address=shipping_address,
        )
        for item in row["items"]:
            OrderItem.objects.create(
                order=order,
                product=Product.objects.get(sku=item["sku"]),
                quantity=item["quantity"],
                unit_price=item["unit_price"],
            )
        return True
