from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    AdminContactMessageViewSet,
    AdminDashboardOverview,
    AdminDiscountCodeViewSet,
    AdminOrderViewSet,
    AdminProductViewSet,
    AdminQuizContentView,
    AdminQuizResultListView,
    AdminUserAccessUpdateView,
    AdminUserListView,
)

router = DefaultRouter()
router.register('orders', AdminOrderViewSet, basename='admin-order')
router.register('products', AdminProductViewSet, basename='admin-product')
router.register('messages', AdminContactMessageViewSet, basename='admin-message')
router.register('discount-codes', AdminDiscountCodeViewSet, basename='admin-discount-code')

urlpatterns = [
    path('dashboard/', AdminDashboardOverview.as_view(), name='admin-dashboard-overview'),
    path('users/', AdminUserListView.as_view(), name='admin-users'),
    path('users/<int:pk>/access/', AdminUserAccessUpdateView.as_view(), name='admin-user-access'),
    path('quiz-content/', AdminQuizContentView.as_view(), name='admin-quiz-content'),
    path('quiz-results/', AdminQuizResultListView.as_view(), name='admin-quiz-results'),
]

urlpatterns += router.urls
