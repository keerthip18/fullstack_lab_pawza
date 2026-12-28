from django.db import models
from django.utils import timezone

# Create your models here.

class Customer(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone_number = models.CharField(max_length=20, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "customer"


class CustomerProfile(models.Model):
    customer = models.OneToOneField(
        Customer, on_delete=models.CASCADE, related_name="profile"
    )
    date_of_birth = models.DateField(null=True, blank=True)
    preferences = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "customer_profile"


class CustomerAddress(models.Model):
    class AddressType(models.TextChoices):
        HOME = "home"
        BILLING = "billing"
        SHIPPING = "shipping"
        OTHER = "other"

    customer = models.ForeignKey(
        Customer, on_delete=models.CASCADE, related_name="addresses"
    )
    address_type = models.CharField(max_length=20, choices=AddressType.choices)
    address_line1 = models.CharField(max_length=255)
    address_line2 = models.CharField(max_length=255, blank=True)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100, blank=True)
    zip_code = models.CharField(max_length=20, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "customer_address"
        constraints = [
            models.CheckConstraint(
                check=models.Q(address_type__in=["home", "billing", "shipping", "other"]),
                name="customer_address_type_valid",
            ),
        ]


class Product(models.Model):
    is_active = models.BooleanField(default=True)
    product_name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    sku = models.CharField(max_length=100, unique=True)
    # Decimal, not float: floats can't store amounts like 0.10 exactly.
    price = models.DecimalField(max_digits=10, decimal_places=2)
    # The web address of a photo. Empty means the website draws a picture instead.
    image_url = models.URLField(max_length=500, blank=True, default="")
    # A shortcut through ProductCategory, so we can write product.categories.
    # It adds no column. The names are in quotes because they come later in this file.
    categories = models.ManyToManyField(
        "Category", through="ProductCategory", related_name="products"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "product"
        constraints = [
            models.CheckConstraint(
                check=models.Q(price__gte=0), name="product_price_not_negative"
            ),
        ]


class Category(models.Model):
    category_name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "category"


class ProductCategory(models.Model):
    # Links products and categories: a product can be in many categories,
    # and a category can have many products.
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, related_name="product_categories"
    )
    category = models.ForeignKey(
        Category, on_delete=models.CASCADE, related_name="product_categories"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "product_category"
        constraints = [
            models.UniqueConstraint(
                fields=["product", "category"], name="product_category_unique"
            ),
        ]


class Order(models.Model):
    class OrderStatus(models.TextChoices):
        PENDING = "pending"
        PAID = "paid"
        SHIPPED = "shipped"
        DELIVERED = "delivered"
        CANCELLED = "cancelled"

    # RESTRICT: a customer who has orders can't be deleted.
    customer = models.ForeignKey(
        Customer, on_delete=models.RESTRICT, related_name="orders"
    )
    order_number = models.CharField(max_length=50, unique=True)
    order_date = models.DateTimeField(default=timezone.now)
    order_status = models.CharField(
        max_length=20, choices=OrderStatus.choices, default=OrderStatus.PENDING
    )
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    # SET_NULL: if the address is deleted, the order stays without an address.
    shipping_address = models.ForeignKey(
        CustomerAddress,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="orders",
    )

    class Meta:
        # "order" is a reserved word in SQL, so the table is called "orders".
        db_table = "orders"
        constraints = [
            models.CheckConstraint(
                check=models.Q(
                    order_status__in=["pending", "paid", "shipped", "delivered", "cancelled"]
                ),
                name="orders_status_valid",
            ),
            models.CheckConstraint(
                check=models.Q(total_amount__gte=0), name="orders_total_not_negative"
            ),
        ]


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    # RESTRICT: a product that has been ordered can't be deleted.
    product = models.ForeignKey(
        Product, on_delete=models.RESTRICT, related_name="order_items"
    )
    quantity = models.PositiveIntegerField()
    # The price when it was ordered, so later price changes don't affect it.
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "order_item"
        constraints = [
            models.CheckConstraint(
                check=models.Q(quantity__gt=0), name="order_item_quantity_positive"
            ),
            models.CheckConstraint(
                check=models.Q(unit_price__gte=0),
                name="order_item_unit_price_not_negative",
            ),
            models.UniqueConstraint(
                fields=["order", "product"], name="order_item_unique_product"
            ),
        ]

    # Calculated when you read it, so it always matches quantity and unit_price.
    @property
    def sub_total(self):
        return self.quantity * self.unit_price
