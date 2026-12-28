from django.db.models import RestrictedError
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Category, Customer, Order, Product
from .serializers import (
    CategorySerializer,
    CustomerSerializer,
    OrderSerializer,
    ProductSerializer,
)


class CustomerListView(APIView):
    # GET /customers/
    def get(self, request):
        # select_related loads each profile in the same query (a SQL JOIN).
        # prefetch_related loads all the addresses in one extra query.
        customers = Customer.objects.select_related("profile").prefetch_related(
            "addresses"
        )
        serializer = CustomerSerializer(customers, many=True)
        return Response(serializer.data)

    # POST /customers/
    def post(self, request):
        # request.data is the JSON body sent by the client.
        serializer = CustomerSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class CustomerDetailView(APIView):
    def get_customer(self, customer_id):
        # Used by every method below. Sends a 404 when no customer has this id.
        return get_object_or_404(Customer, id=customer_id)

    # GET /customers/<customer_id>/
    def get(self, request, customer_id):
        customer = self.get_customer(customer_id)
        serializer = CustomerSerializer(customer)
        return Response(serializer.data)

    # PUT /customers/<customer_id>/ - all required fields must be sent.
    def put(self, request, customer_id):
        customer = self.get_customer(customer_id)
        serializer = CustomerSerializer(customer, data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        # A customer was passed in, so save() updates it instead of inserting.
        serializer.save()
        return Response(serializer.data)

    # PATCH /customers/<customer_id>/ - send only the fields that change.
    def patch(self, request, customer_id):
        customer = self.get_customer(customer_id)
        serializer = CustomerSerializer(customer, data=request.data, partial=True)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data)

    # DELETE /customers/<customer_id>/
    def delete(self, request, customer_id):
        customer = self.get_customer(customer_id)
        try:
            customer.delete()
        except RestrictedError:
            # Order.customer uses on_delete=RESTRICT.
            return Response(
                {"detail": "This customer has orders, so they can't be deleted."},
                status=status.HTTP_409_CONFLICT,
            )
        return Response(status=status.HTTP_204_NO_CONTENT)


class CategoryListView(APIView):
    # GET /categories/ - read only, so there is no post() here.
    def get(self, request):
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)


class ProductListView(APIView):
    # GET /products/
    def get(self, request):
        # Loads every product's categories in one extra query.
        products = Product.objects.prefetch_related("categories")
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

    # POST /products/
    def post(self, request):
        serializer = ProductSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ProductDetailView(APIView):
    def get_product(self, product_id):
        return get_object_or_404(Product, id=product_id)

    # GET /products/<product_id>/
    def get(self, request, product_id):
        product = self.get_product(product_id)
        serializer = ProductSerializer(product)
        return Response(serializer.data)

    # PUT /products/<product_id>/ - all required fields must be sent.
    def put(self, request, product_id):
        product = self.get_product(product_id)
        serializer = ProductSerializer(product, data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data)

    # PATCH /products/<product_id>/ - send only the fields that change.
    def patch(self, request, product_id):
        product = self.get_product(product_id)
        serializer = ProductSerializer(product, data=request.data, partial=True)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data)

    # DELETE /products/<product_id>/
    def delete(self, request, product_id):
        product = self.get_product(product_id)
        try:
            product.delete()
        except RestrictedError:
            # OrderItem.product uses on_delete=RESTRICT.
            return Response(
                {"detail": "This product has been ordered, so it can't be deleted."},
                status=status.HTTP_409_CONFLICT,
            )
        return Response(status=status.HTTP_204_NO_CONTENT)


class OrderListView(APIView):
    # GET /orders/
    def get(self, request):
        # Loads all the items, and the product of each item, in two extra queries.
        orders = Order.objects.prefetch_related("items__product")
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)

    # POST /orders/
    def post(self, request):
        serializer = OrderSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class OrderDetailView(APIView):
    def get_order(self, order_id):
        return get_object_or_404(Order, id=order_id)

    # GET /orders/<order_id>/
    def get(self, request, order_id):
        order = self.get_order(order_id)
        serializer = OrderSerializer(order)
        return Response(serializer.data)

    # PUT /orders/<order_id>/ - all required fields must be sent.
    def put(self, request, order_id):
        order = self.get_order(order_id)
        serializer = OrderSerializer(order, data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data)

    # PATCH /orders/<order_id>/ - send only the fields that change.
    def patch(self, request, order_id):
        order = self.get_order(order_id)
        serializer = OrderSerializer(order, data=request.data, partial=True)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data)

    # DELETE /orders/<order_id>/
    def delete(self, request, order_id):
        order = self.get_order(order_id)
        order.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
