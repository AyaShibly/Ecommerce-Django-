from rest_framework import serializers

from users.serializers import AddressSerializer

from .models import DiscountCode, Order, OrderItem, PaymentRecord
from .services import calculate_cart_totals, checkout


class DiscountCodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = DiscountCode
        fields = ['id', 'code', 'percentage', 'is_active', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class OrderItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_name', 'quantity', 'price_at_purchase', 'subtotal']
        read_only_fields = fields


class PaymentRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentRecord
        fields = ['id', 'provider', 'transaction_id', 'amount', 'status', 'created_at']
        read_only_fields = fields


class OrderSerializer(serializers.ModelSerializer):
    address = AddressSerializer(read_only=True)
    items = OrderItemSerializer(many=True, read_only=True)
    payment_records = PaymentRecordSerializer(many=True, read_only=True)
    subtotal_before_discount = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            'id',
            'address',
            'status',
            'payment_status',
            'payment_method',
            'delivery_fee',
            'discount_code',
            'discount_percentage',
            'discount_amount',
            'subtotal_before_discount',
            'total_price',
            'items',
            'payment_records',
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields

    def get_subtotal_before_discount(self, obj):
        return obj.total_price - obj.delivery_fee + obj.discount_amount


class CheckoutSerializer(serializers.Serializer):
    address_id = serializers.IntegerField()
    payment_method = serializers.ChoiceField(
        choices=Order.PAYMENT_METHOD_CHOICES,
        default=Order.METHOD_CASH_ON_DELIVERY,
    )
    discount_code = serializers.CharField(required=False, allow_blank=True, write_only=True)
    payment_details = serializers.DictField(required=False, default=dict, write_only=True)

    def save(self, **kwargs):
        return checkout(
            user=self.context['request'].user,
            address_id=self.validated_data['address_id'],
            payment_method=self.validated_data['payment_method'],
            payment_details=self.validated_data.get('payment_details', {}),
            discount_code=self.validated_data.get('discount_code', ''),
        )


class DiscountPreviewSerializer(serializers.Serializer):
    discount_code = serializers.CharField(required=False, allow_blank=True)

    def save(self, **kwargs):
        request = self.context['request']
        totals = calculate_cart_totals(request.user, self.validated_data.get('discount_code', ''))
        return {
            'discount_code': totals['discount_code'],
            'discount_percentage': str(totals['discount_percentage']),
            'discount_amount': str(totals['discount_amount']),
            'subtotal_before_discount': str(totals['subtotal']),
            'delivery_fee': str(totals['delivery_fee']),
            'total_price': str(totals['total']),
        }
