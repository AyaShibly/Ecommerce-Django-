from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import CartItemViewSet, CurrentCartView

router = DefaultRouter()
router.register('cart/items', CartItemViewSet, basename='cart-item')

urlpatterns = [
    path('cart/', CurrentCartView.as_view(), name='current-cart'),
]

urlpatterns += router.urls
