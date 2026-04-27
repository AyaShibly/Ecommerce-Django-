from django.contrib.auth import get_user_model
from django.db.models import Sum
from rest_framework import serializers

from contact.models import ContactMessage
from orders.models import DiscountCode, Order, OrderItem
from orders.serializers import DiscountCodeSerializer
from products.models import Category, Product
from products.serializers import CategorySerializer
from quiz.models import QuizResult
from quiz.serializers import QuizContentSerializer
from users.serializers import AddressSerializer

User = get_user_model()


class AdminUserSerializer(serializers.ModelSerializer):
    orders_count = serializers.SerializerMethodField()
    total_spent = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'is_staff',
            'is_superuser',
            'is_active',
            'date_joined',
            'last_login',
            'orders_count',
            'total_spent',
        ]
        read_only_fields = fields

    def get_orders_count(self, obj):
        value = getattr(obj, 'orders_count', None)
        if value is None:
            value = obj.orders.count()
        return value

    def get_total_spent(self, obj):
        total = getattr(obj, 'total_spent', None)
        if total is None:
            total = obj.orders.aggregate(total=Sum('total_price'))['total']
        return total or '0.00'


class AdminUserAccessUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['is_staff', 'is_superuser', 'is_active']

    def validate(self, attrs):
        request = self.context['request']
        target = self.instance

        if target == request.user and 'is_staff' in attrs and not attrs['is_staff']:
            raise serializers.ValidationError({'is_staff': 'You cannot remove your own staff access.'})

        if target == request.user and 'is_superuser' in attrs and not attrs['is_superuser']:
            raise serializers.ValidationError({'is_superuser': 'You cannot remove your own admin access.'})

        if not request.user.is_superuser:
            if 'is_superuser' in attrs and attrs['is_superuser'] != target.is_superuser:
                raise serializers.ValidationError({'is_superuser': 'Only a superuser can grant or remove admin access.'})
            if 'is_active' in attrs and attrs['is_active'] != target.is_active:
                raise serializers.ValidationError({'is_active': 'Only a superuser can activate or deactivate accounts.'})

        if attrs.get('is_superuser'):
            attrs['is_staff'] = True

        return attrs


class AdminOrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_name', 'quantity', 'price_at_purchase', 'subtotal']
        read_only_fields = fields


class AdminOrderSerializer(serializers.ModelSerializer):
    user = AdminUserSerializer(read_only=True)
    address = AddressSerializer(read_only=True)
    items = AdminOrderItemSerializer(many=True, read_only=True)
    subtotal_before_discount = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            'id',
            'user',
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
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields

    def get_subtotal_before_discount(self, obj):
        return obj.total_price - obj.delivery_fee + obj.discount_amount


class AdminOrderUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['status', 'payment_status']


class AdminProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source='category',
        write_only=True,
    )
    review_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'slug',
            'description',
            'price',
            'stock',
            'image',
            'category',
            'category_id',
            'is_active',
            'suitable_skin_types',
            'target_concerns',
            'is_for_sensitive_skin',
            'product_type',
            'step_order',
            'review_count',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def _parse_json_list(self, value, field_name):
        if isinstance(value, str):
            try:
                value = serializers.JSONField().to_internal_value(value)
            except serializers.ValidationError as exc:
                raise serializers.ValidationError({field_name: exc.detail})
        if value in (None, ''):
            return []
        if not isinstance(value, list):
            raise serializers.ValidationError({field_name: 'This field must be a list.'})
        return [str(item).strip() for item in value if str(item).strip()]

    def validate_suitable_skin_types(self, value):
        return self._parse_json_list(value, 'suitable_skin_types')

    def validate_target_concerns(self, value):
        return self._parse_json_list(value, 'target_concerns')


class AdminContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'subject', 'message', 'is_resolved', 'created_at']
        read_only_fields = ['id', 'name', 'email', 'subject', 'message', 'created_at']


class AdminQuizResultSerializer(serializers.ModelSerializer):
    user_display = serializers.SerializerMethodField()
    recommended_products = serializers.SerializerMethodField()

    class Meta:
        model = QuizResult
        fields = [
            'id',
            'user_display',
            'skin_type',
            'main_concern',
            'sensitivity',
            'routine_preference',
            'recommended_products',
            'routine_steps',
            'explanation',
            'created_at',
        ]
        read_only_fields = fields

    def get_user_display(self, obj):
        if obj.user:
            return obj.user.get_full_name() or obj.user.username
        return 'Guest'

    def get_recommended_products(self, obj):
        return [
            {
                'id': product.id,
                'name': product.name,
                'slug': product.slug,
                'price': str(product.price),
            }
            for product in obj.recommended_products.all()
        ]


class AdminDiscountCodeSerializer(DiscountCodeSerializer):
    class Meta(DiscountCodeSerializer.Meta):
        fields = DiscountCodeSerializer.Meta.fields
