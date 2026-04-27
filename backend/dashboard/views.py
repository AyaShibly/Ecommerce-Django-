from decimal import Decimal

from django.contrib.auth import get_user_model
from django.db.models import Count, DecimalField, ExpressionWrapper, F, Sum
from rest_framework import filters, generics, viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from contact.models import ContactMessage
from orders.models import DiscountCode, Order
from products.models import Product
from quiz.models import QuizContent, QuizResult

from .permissions import IsStaffUser
from .serializers import (
    AdminContactMessageSerializer,
    AdminDiscountCodeSerializer,
    AdminOrderSerializer,
    AdminOrderUpdateSerializer,
    AdminProductSerializer,
    AdminQuizResultSerializer,
    AdminUserAccessUpdateSerializer,
    AdminUserSerializer,
)
from quiz.serializers import QuizContentSerializer

User = get_user_model()


class AdminDashboardOverview(APIView):
    permission_classes = [IsStaffUser]

    def get(self, request):
        completed_orders = Order.objects.exclude(status=Order.STATUS_CANCELLED)
        merchandise_total = completed_orders.aggregate(
            total=Sum(
                ExpressionWrapper(
                    F('items__price_at_purchase') * F('items__quantity'),
                    output_field=DecimalField(max_digits=12, decimal_places=2),
                )
            )
        )['total'] or Decimal('0.00')
        delivery_total = completed_orders.aggregate(total=Sum('delivery_fee'))['total'] or Decimal('0.00')
        total_revenue = completed_orders.aggregate(total=Sum('total_price'))['total'] or Decimal('0.00')
        recent_orders = (
            Order.objects.select_related('user', 'address')
            .prefetch_related('items')
            .order_by('-created_at')[:5]
        )

        return Response(
            {
                'metrics': {
                    'users_total': User.objects.count(),
                    'staff_total': User.objects.filter(is_staff=True).count(),
                    'products_total': Product.objects.count(),
                    'low_stock_products': Product.objects.filter(stock__lte=5, is_active=True).count(),
                    'orders_total': Order.objects.count(),
                    'pending_orders': Order.objects.filter(status=Order.STATUS_PENDING).count(),
                    'contact_unresolved': ContactMessage.objects.filter(is_resolved=False).count(),
                    'quiz_results_total': QuizResult.objects.count(),
                    'merchandise_total': str(merchandise_total),
                    'delivery_total': str(delivery_total),
                    'revenue_total': str(total_revenue),
                },
                'order_status_breakdown': list(
                    Order.objects.values('status').annotate(total=Count('id')).order_by('status')
                ),
                'payment_status_breakdown': list(
                    Order.objects.values('payment_status').annotate(total=Count('id')).order_by('payment_status')
                ),
                'recent_orders': AdminOrderSerializer(recent_orders, many=True).data,
            }
        )


class AdminUserListView(generics.ListAPIView):
    serializer_class = AdminUserSerializer
    permission_classes = [IsStaffUser]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['username', 'email', 'first_name', 'last_name']
    ordering_fields = ['date_joined', 'username', 'last_login']
    ordering = ['-date_joined']

    def get_queryset(self):
        return User.objects.annotate(
            orders_count=Count('orders', distinct=True),
            total_spent=Sum('orders__total_price'),
        )


class AdminUserAccessUpdateView(generics.UpdateAPIView):
    serializer_class = AdminUserAccessUpdateSerializer
    permission_classes = [IsStaffUser]
    queryset = User.objects.all()
    http_method_names = ['patch', 'head', 'options']

    def patch(self, request, *args, **kwargs):
        response = super().patch(request, *args, **kwargs)
        user = self.get_object()
        return Response(AdminUserSerializer(user).data, status=response.status_code)


class AdminOrderViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['id', 'user__username', 'user__email', 'address__full_name', 'address__city']
    ordering_fields = ['created_at', 'total_price', 'status', 'payment_status']
    ordering = ['-created_at']
    http_method_names = ['get', 'patch', 'head', 'options']

    def get_queryset(self):
        return (
            Order.objects.select_related('user', 'address')
            .prefetch_related('items')
            .all()
        )

    def get_serializer_class(self):
        if self.action in {'update', 'partial_update'}:
            return AdminOrderUpdateSerializer
        return AdminOrderSerializer

    def partial_update(self, request, *args, **kwargs):
        response = super().partial_update(request, *args, **kwargs)
        order = self.get_object()
        return Response(AdminOrderSerializer(order).data, status=response.status_code)


class AdminProductViewSet(viewsets.ModelViewSet):
    serializer_class = AdminProductSerializer
    permission_classes = [IsStaffUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description', 'slug']
    ordering_fields = ['created_at', 'price', 'stock', 'name']
    ordering = ['-created_at']

    def get_queryset(self):
        return Product.objects.select_related('category').annotate(review_count=Count('reviews'))


class AdminContactMessageViewSet(viewsets.ModelViewSet):
    serializer_class = AdminContactMessageSerializer
    permission_classes = [IsStaffUser]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'email', 'subject', 'message']
    ordering_fields = ['created_at', 'is_resolved']
    ordering = ['-created_at']
    http_method_names = ['get', 'patch', 'head', 'options']

    def get_queryset(self):
        return ContactMessage.objects.all()


class AdminDiscountCodeViewSet(viewsets.ModelViewSet):
    serializer_class = AdminDiscountCodeSerializer
    permission_classes = [IsStaffUser]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['code']
    ordering_fields = ['code', 'percentage', 'created_at']
    ordering = ['code']

    def get_queryset(self):
        return DiscountCode.objects.all()


class AdminQuizResultListView(generics.ListAPIView):
    serializer_class = AdminQuizResultSerializer
    permission_classes = [IsStaffUser]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['user__username', 'user__email', 'skin_type', 'main_concern']
    ordering_fields = ['created_at', 'skin_type', 'main_concern']
    ordering = ['-created_at']

    def get_queryset(self):
        return QuizResult.objects.select_related('user').prefetch_related('recommended_products')


class AdminQuizContentView(APIView):
    permission_classes = [IsStaffUser]

    def get(self, request):
        return Response(QuizContentSerializer(QuizContent.load()).data)

    def patch(self, request):
        content = QuizContent.load()
        serializer = QuizContentSerializer(content, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
