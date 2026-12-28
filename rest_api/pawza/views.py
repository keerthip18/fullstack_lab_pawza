from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Customer
from .serializers import CustomerSerializer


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
        customer.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
