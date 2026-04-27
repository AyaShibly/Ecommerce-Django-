from decimal import Decimal, ROUND_HALF_UP

from django.db import transaction
from rest_framework.exceptions import ValidationError

from cart.services import get_active_cart
from products.models import Product
from users.models import Address

from .models import DiscountCode, Order, OrderItem, PaymentRecord

DELIVERY_FEE = Decimal('4.00')


def get_discount_code(code):
    normalized = (code or '').strip().upper()
    if not normalized:
        return None

    discount = DiscountCode.objects.filter(code=normalized, is_active=True).first()
    if not discount:
        raise ValidationError({'discount_code': 'Discount code is invalid or inactive.'})
    return discount


def calculate_cart_totals(user, discount_code=None, lock_products=False):
    cart = get_active_cart(user)
    items = list(cart.items.select_related('product'))
    if not items:
        raise ValidationError('Cannot calculate totals for an empty cart.')

    product_ids = [item.product_id for item in items]
    queryset = Product.objects.select_for_update() if lock_products else Product.objects
    products = queryset.in_bulk(product_ids)
    subtotal = Decimal('0.00')

    for item in items:
        product = products.get(item.product_id)
        if not product or not product.is_active:
            raise ValidationError(f'{item.product.name} is no longer available.')
        if item.quantity > product.stock:
            raise ValidationError(f'Only {product.stock} units of {product.name} are available.')
        subtotal += product.price * item.quantity

    discount = get_discount_code(discount_code)
    discount_amount = Decimal('0.00')
    discount_percentage = Decimal('0.00')
    discount_value = ''
    if discount:
        discount_percentage = discount.percentage
        discount_value = discount.code
        discount_amount = (subtotal * discount_percentage / Decimal('100')).quantize(
            Decimal('0.01'),
            rounding=ROUND_HALF_UP,
        )

    final_total = subtotal - discount_amount + DELIVERY_FEE
    if final_total < Decimal('0.00'):
        final_total = Decimal('0.00')

    return {
        'cart': cart,
        'items': items,
        'products': products,
        'subtotal': subtotal,
        'discount_code': discount_value,
        'discount_percentage': discount_percentage,
        'discount_amount': discount_amount,
        'delivery_fee': DELIVERY_FEE,
        'total': final_total,
    }


@transaction.atomic
def checkout(user, address_id, payment_method, payment_details=None, discount_code=None):
    payment_details = payment_details or {}
    address = Address.objects.filter(id=address_id, user=user).first()
    if not address:
        raise ValidationError({'address_id': 'Address not found.'})

    totals = calculate_cart_totals(user, discount_code, lock_products=True)
    cart = totals['cart']
    items = totals['items']
    products = totals['products']

    order = Order.objects.create(
        user=user,
        address=address,
        payment_method=payment_method,
        payment_status=Order.PAYMENT_PENDING,
        status=Order.STATUS_PENDING,
        delivery_fee=totals['delivery_fee'],
        discount_code=totals['discount_code'],
        discount_percentage=totals['discount_percentage'],
        discount_amount=totals['discount_amount'],
        total_price=totals['total'],
    )

    order_items = []
    for item in items:
        product = products[item.product_id]
        product.stock -= item.quantity
        product.save(update_fields=['stock', 'updated_at'])
        order_items.append(
            OrderItem(
                order=order,
                product=product,
                product_name=product.name,
                quantity=item.quantity,
                price_at_purchase=product.price,
            )
        )
    OrderItem.objects.bulk_create(order_items)

    provider = {
        Order.METHOD_CASH_ON_DELIVERY: 'manual_cash_on_delivery',
    }.get(payment_method, 'manual')

    PaymentRecord.objects.create(
        order=order,
        amount=totals['total'],
        status=Order.PAYMENT_PENDING,
        provider=provider,
        raw_response=payment_details,
    )

    cart.items.all().delete()
    cart.is_active = False
    cart.save(update_fields=['is_active', 'updated_at'])
    return order


@transaction.atomic
def cancel_order(order, cancelled_by_staff=False):
    if order.status == Order.STATUS_CANCELLED:
        return order
    if not cancelled_by_staff and order.status not in {Order.STATUS_PENDING, Order.STATUS_PAID}:
        raise ValidationError('This order can no longer be cancelled.')
    if order.status in {Order.STATUS_SHIPPED, Order.STATUS_DELIVERED} and not cancelled_by_staff:
        raise ValidationError('Shipped or delivered orders cannot be cancelled by customer.')

    for item in order.items.select_related('product'):
        if item.product_id:
            product = Product.objects.select_for_update().get(pk=item.product_id)
            product.stock += item.quantity
            product.save(update_fields=['stock', 'updated_at'])

    order.status = Order.STATUS_CANCELLED
    if order.payment_status == Order.PAYMENT_PAID:
        order.payment_status = Order.PAYMENT_REFUNDED
    order.save(update_fields=['status', 'payment_status', 'updated_at'])
    return order
