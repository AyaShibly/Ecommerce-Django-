from django.contrib import admin
from django.contrib.auth import get_user_model
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin

from .models import Address

User = get_user_model()


class AddressInline(admin.TabularInline):
    model = Address
    extra = 0
    readonly_fields = ['created_at', 'updated_at']


try:
    admin.site.unregister(User)
except admin.sites.NotRegistered:
    pass


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    list_display = ['username', 'email', 'first_name', 'last_name', 'is_staff', 'is_active']
    search_fields = ['username', 'email', 'first_name', 'last_name']
    list_filter = ['is_staff', 'is_superuser', 'is_active']
    inlines = [AddressInline]


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'user', 'city', 'country', 'is_default', 'created_at']
    list_filter = ['country', 'city', 'is_default']
    search_fields = ['full_name', 'phone', 'user__username', 'address_line1', 'city']
    readonly_fields = ['created_at', 'updated_at']
