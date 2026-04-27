from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework import status
from rest_framework.test import APIClient

from orders.models import DiscountCode
from products.models import Category, Product

User = get_user_model()


class EcommerceApiFlowTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.category = Category.objects.create(
            name='Cleansers',
            slug='cleansers',
        )
        self.product = Product.objects.create(
            name='Gentle Gel Cleanser',
            slug='gentle-gel-cleanser',
            description='A gentle cleanser for daily use.',
            price=Decimal('15.00'),
            stock=3,
            category=self.category,
            is_active=True,
            product_type='cleanser',
            suitable_skin_types=['oily', 'combination'],
            target_concerns=['acne', 'pores'],
            is_for_sensitive_skin=True,
            step_order=1,
        )

    def authenticate(self):
        response = self.client.post(
            '/api/auth/register/',
            {
                'username': 'customer',
                'email': 'customer@example.com',
                'password': 'StrongPass123!',
                'password_confirm': 'StrongPass123!',
            },
            format='json',
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        response = self.client.post(
            '/api/auth/login/',
            {'username': 'customer', 'password': 'StrongPass123!'},
            format='json',
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")
        return User.objects.get(username='customer')

    def test_full_checkout_flow(self):
        self.authenticate()

        address_response = self.client.post(
            '/api/addresses/',
            {
                'full_name': 'Customer One',
                'phone': '123456',
                'address_line1': '123 Main Street',
                'city': 'Beirut',
                'country': 'Lebanon',
                'is_default': True,
            },
            format='json',
        )
        self.assertEqual(address_response.status_code, status.HTTP_201_CREATED)

        cart_response = self.client.post(
            '/api/cart/items/',
            {'product_id': self.product.id, 'quantity': 2},
            format='json',
        )
        self.assertEqual(cart_response.status_code, status.HTTP_201_CREATED)

        checkout_response = self.client.post(
            '/api/orders/checkout/',
            {
                'address_id': address_response.data['id'],
                'payment_method': 'cash_on_delivery',
            },
            format='json',
        )
        self.assertEqual(checkout_response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(checkout_response.data['delivery_fee'], '4.00')
        self.assertEqual(checkout_response.data['total_price'], '34.00')

        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 1)

    def test_cannot_add_more_than_available_stock(self):
        self.authenticate()

        response = self.client.post(
            '/api/cart/items/',
            {'product_id': self.product.id, 'quantity': 4},
            format='json',
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_discount_code_is_applied_at_checkout(self):
        self.authenticate()
        discount = DiscountCode.objects.create(code='SAVE10', percentage=Decimal('10.00'), is_active=True)

        address_response = self.client.post(
            '/api/addresses/',
            {
                'full_name': 'Customer One',
                'phone': '123456',
                'address_line1': '123 Main Street',
                'city': 'Beirut',
                'country': 'Lebanon',
                'is_default': True,
            },
            format='json',
        )
        self.assertEqual(address_response.status_code, status.HTTP_201_CREATED)

        cart_response = self.client.post(
            '/api/cart/items/',
            {'product_id': self.product.id, 'quantity': 2},
            format='json',
        )
        self.assertEqual(cart_response.status_code, status.HTTP_201_CREATED)

        preview_response = self.client.post(
            '/api/orders/discount-preview/',
            {'discount_code': discount.code},
            format='json',
        )
        self.assertEqual(preview_response.status_code, status.HTTP_200_OK)
        self.assertEqual(preview_response.data['discount_amount'], '3.00')
        self.assertEqual(preview_response.data['total_price'], '31.00')

        checkout_response = self.client.post(
            '/api/orders/checkout/',
            {
                'address_id': address_response.data['id'],
                'payment_method': 'cash_on_delivery',
                'discount_code': discount.code,
            },
            format='json',
        )
        self.assertEqual(checkout_response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(checkout_response.data['discount_code'], 'SAVE10')
        self.assertEqual(checkout_response.data['discount_percentage'], '10.00')
        self.assertEqual(checkout_response.data['discount_amount'], '3.00')
        self.assertEqual(checkout_response.data['total_price'], '31.00')

    def test_public_product_quiz_and_contact_endpoints(self):
        product_response = self.client.get('/api/products/')
        self.assertEqual(product_response.status_code, status.HTTP_200_OK)
        self.assertEqual(product_response.data['count'], 1)

        quiz_response = self.client.post(
            '/api/quiz/',
            {
                'skin_type': 'oily',
                'main_concern': 'acne',
                'sensitivity': 'medium',
                'routine_preference': 'simple',
            },
            format='json',
        )
        self.assertEqual(quiz_response.status_code, status.HTTP_201_CREATED)
        self.assertIn('routine_steps', quiz_response.data)

        contact_response = self.client.post(
            '/api/contact/',
            {
                'name': 'Visitor',
                'email': 'visitor@example.com',
                'subject': 'Product question',
                'message': 'Can you recommend a cleanser for oily skin?',
            },
            format='json',
        )
        self.assertEqual(contact_response.status_code, status.HTTP_201_CREATED)
