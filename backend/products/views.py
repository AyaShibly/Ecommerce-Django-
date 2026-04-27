from django.db.models import Avg, Count, Q
from rest_framework import filters, permissions, viewsets

from .models import Category, Product, Review
from .serializers import (
    CategorySerializer,
    ProductDetailSerializer,
    ProductListSerializer,
    ReviewSerializer,
)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny]


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ProductListSerializer
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'created_at']
    ordering = ['-created_at']

    def get_queryset(self):
        queryset = (
            Product.objects.filter(is_active=True)
            .select_related('category')
            .prefetch_related('variants', 'reviews')
            .annotate(
                average_rating=Avg('reviews__rating'),
                review_count=Count('reviews'),
            )
        )

        category = self.request.query_params.get('category')
        available = self.request.query_params.get('available')
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')

        if category:
            category_filter = Q(category__slug=category)
            if category.isdigit():
                category_filter |= Q(category__id=int(category))
            queryset = queryset.filter(category_filter)
        if available in {'true', '1', 'yes'}:
            queryset = queryset.filter(stock__gt=0)
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        return queryset

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ProductDetailSerializer
        return ProductListSerializer


class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = Review.objects.select_related('user', 'product')
        product = self.request.query_params.get('product')
        if product:
            product_filter = Q(product__slug=product)
            if product.isdigit():
                product_filter |= Q(product__id=int(product))
            queryset = queryset.filter(product_filter)
        if self.request.method not in permissions.SAFE_METHODS:
            queryset = queryset.filter(user=self.request.user)
        return queryset

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
