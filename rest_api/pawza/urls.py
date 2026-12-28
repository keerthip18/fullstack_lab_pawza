from django.urls import path

from .views import (
    CategoryListView,
    CustomerDetailView,
    CustomerListView,
    OrderDetailView,
    OrderListView,
    ProductDetailView,
    ProductListView,
)

urlpatterns = [
    path("customers/", CustomerListView.as_view(), name="customer-list"),
    path(
        "customers/<int:customer_id>/",
        CustomerDetailView.as_view(),
        name="customer-detail",
    ),
    path("categories/", CategoryListView.as_view(), name="category-list"),
    path("products/", ProductListView.as_view(), name="product-list"),
    path(
        "products/<int:product_id>/",
        ProductDetailView.as_view(),
        name="product-detail",
    ),
    path("orders/", OrderListView.as_view(), name="order-list"),
    path("orders/<int:order_id>/", OrderDetailView.as_view(), name="order-detail"),
]
