from django.contrib import admin

from .models import DiscountCode, Order, OrderItem, PaymentRecord


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ['product_name', 'quantity', 'price_at_purchase']
    can_delete = False


class PaymentRecordInline(admin.TabularInline):
    model = PaymentRecord
    extra = 0
    readonly_fields = ['provider', 'transaction_id', 'amount', 'status', 'raw_response', 'created_at']
    can_delete = False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'status', 'payment_status', 'payment_method', 'discount_code', 'total_price', 'created_at']
    list_filter = ['status', 'payment_status', 'payment_method', 'created_at']
    search_fields = ['id', 'user__username', 'user__email', 'items__product_name']
    readonly_fields = ['discount_percentage', 'discount_amount', 'total_price', 'created_at', 'updated_at']
    inlines = [OrderItemInline, PaymentRecordInline]


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ['order', 'product_name', 'quantity', 'price_at_purchase']
    search_fields = ['order__id', 'product_name']


@admin.register(PaymentRecord)
class PaymentRecordAdmin(admin.ModelAdmin):
    list_display = ['order', 'amount', 'status', 'provider', 'created_at']
    list_filter = ['status', 'provider', 'created_at']
    search_fields = ['order__id', 'transaction_id']
    readonly_fields = ['created_at']


@admin.register(DiscountCode)
class DiscountCodeAdmin(admin.ModelAdmin):
    list_display = ['code', 'percentage', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['code']
