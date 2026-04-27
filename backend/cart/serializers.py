from rest_framework import serializers

from products.serializers import ProductListSerializer

from .models import Cart, CartItem
from .services import add_item, update_item


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductListSerializer(read_only=True)
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'quantity', 'unit_price', 'subtotal', 'created_at', 'updated_at']
        read_only_fields = ['id', 'product', 'unit_price', 'subtotal', 'created_at', 'updated_at']


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    total_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = Cart
        fields = ['id', 'items', 'total_price', 'is_active', 'created_at', 'updated_at']
        read_only_fields = ['id', 'items', 'total_price', 'is_active', 'created_at', 'updated_at']


class AddCartItemSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)

    def save(self, **kwargs):
        return add_item(
            user=self.context['request'].user,
            product_id=self.validated_data['product_id'],
            quantity=self.validated_data['quantity'],
        )


class UpdateCartItemSerializer(serializers.Serializer):
    quantity = serializers.IntegerField(min_value=1)

    def save(self, **kwargs):
        return update_item(
            user=self.context['request'].user,
            item=self.context['item'],
            quantity=self.validated_data['quantity'],
        )
