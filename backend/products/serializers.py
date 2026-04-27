from django.db.models import Avg
from rest_framework import serializers

from .models import Category, Product, ProductVariant, Review


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'created_at', 'updated_at']
        read_only_fields = ['id', 'slug', 'created_at', 'updated_at']


class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = ['id', 'size', 'sku', 'price', 'stock', 'is_active']
        read_only_fields = ['id']


class ReviewSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'product', 'rating', 'comment', 'created_at', 'updated_at']
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']

    def validate(self, attrs):
        request = self.context.get('request')
        product = attrs.get('product') or getattr(self.instance, 'product', None)
        if request and request.method == 'POST':
            if Review.objects.filter(user=request.user, product=product).exists():
                raise serializers.ValidationError('You already reviewed this product.')
        return attrs

    def create(self, validated_data):
        validated_data.pop('user', None)
        return Review.objects.create(user=self.context['request'].user, **validated_data)


class ProductListSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    average_rating = serializers.SerializerMethodField()
    review_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'slug',
            'price',
            'stock',
            'image',
            'category',
            'is_active',
            'product_type',
            'average_rating',
            'review_count',
            'created_at',
        ]

    def get_average_rating(self, obj):
        value = getattr(obj, 'average_rating', None)
        if value is None:
            value = obj.reviews.aggregate(avg=Avg('rating'))['avg']
        return round(value, 2) if value is not None else None


class ProductDetailSerializer(ProductListSerializer):
    variants = ProductVariantSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)

    class Meta(ProductListSerializer.Meta):
        fields = ProductListSerializer.Meta.fields + [
            'description',
            'suitable_skin_types',
            'target_concerns',
            'is_for_sensitive_skin',
            'step_order',
            'variants',
            'reviews',
            'updated_at',
        ]
