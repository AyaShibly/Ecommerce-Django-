from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.exceptions import ValidationError

from products.models import Product

from .models import Cart, CartItem


def get_active_cart(user):
    cart, _ = Cart.objects.get_or_create(user=user, is_active=True)
    return cart


def validate_product_for_cart(product, quantity):
    if not product.is_active:
        raise ValidationError('This product is not available.')
    if quantity < 1:
        raise ValidationError('Quantity must be at least 1.')
    if quantity > product.stock:
        raise ValidationError('Not enough stock available.')


@transaction.atomic
def add_item(user, product_id, quantity):
    product = get_object_or_404(Product.objects.select_for_update(), pk=product_id)
    cart = get_active_cart(user)
    existing_item = CartItem.objects.filter(cart=cart, product=product).first()
    new_quantity = quantity + (existing_item.quantity if existing_item else 0)
    validate_product_for_cart(product, new_quantity)

    if existing_item:
        existing_item.quantity = new_quantity
        existing_item.unit_price = product.price
        existing_item.save(update_fields=['quantity', 'unit_price', 'updated_at'])
        return existing_item

    return CartItem.objects.create(
        cart=cart,
        product=product,
        quantity=quantity,
        unit_price=product.price,
    )


@transaction.atomic
def update_item(user, item, quantity):
    product = Product.objects.select_for_update().get(pk=item.product_id)
    validate_product_for_cart(product, quantity)
    item.quantity = quantity
    item.unit_price = product.price
    item.save(update_fields=['quantity', 'unit_price', 'updated_at'])
    return item


def clear_cart(user):
    cart = get_active_cart(user)
    cart.items.all().delete()
    return cart
