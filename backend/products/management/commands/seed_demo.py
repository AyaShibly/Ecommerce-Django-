from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.core.management.base import BaseCommand

from cart.models import Cart, CartItem
from contact.models import ContactMessage
from orders.models import DiscountCode, Order, OrderItem, PaymentRecord
from products.models import Product, Review
from quiz.models import QuizResult
from quiz.services import build_recommendations
from users.models import Address

User = get_user_model()


class Command(BaseCommand):
    help = "Seed demo data for the storefront, quiz, orders, and admin dashboard."

    def handle(self, *args, **options):
        call_command("import_nea_catalog")

        demo_admin = self._create_demo_admin()
        demo_customer = self._create_demo_customer()
        demo_staff = self._create_demo_staff()

        customer_address = self._create_address(
            user=demo_customer,
            full_name="Demo Customer",
            phone="+96170000000",
            address_line1="Hamra Main Street",
            address_line2="Building 12, Floor 4",
            city="Beirut",
            state="",
            postal_code="1103",
            country="Lebanon",
            is_default=True,
        )
        self._create_address(
            user=demo_staff,
            full_name="Support Staff",
            phone="+96171000000",
            address_line1="Saida Sea Road",
            address_line2="Office 3",
            city="Saida",
            state="",
            postal_code="1600",
            country="Lebanon",
            is_default=True,
        )

        self._create_discount_codes()
        self._create_reviews(demo_customer)
        self._create_quiz_results(demo_customer)
        self._create_contact_messages()
        self._create_demo_orders(demo_customer, customer_address)
        self._create_demo_cart(demo_customer)

        self.stdout.write(self.style.SUCCESS("Seeded demo storefront data."))
        self.stdout.write("Admin login: demo_admin / AdminPass123!")
        self.stdout.write("Staff login: support_staff / StaffPass123!")
        self.stdout.write("Customer login: demo_customer / DemoPass123!")

    def _create_demo_admin(self):
        admin, _ = User.objects.update_or_create(
            username="demo_admin",
            defaults={
                "email": "admin@nea-demo.com",
                "first_name": "Nea",
                "last_name": "Admin",
                "is_staff": True,
                "is_superuser": True,
                "is_active": True,
            },
        )
        admin.set_password("AdminPass123!")
        admin.save()
        return admin

    def _create_demo_staff(self):
        staff, _ = User.objects.update_or_create(
            username="support_staff",
            defaults={
                "email": "staff@nea-demo.com",
                "first_name": "Support",
                "last_name": "Staff",
                "is_staff": True,
                "is_superuser": False,
                "is_active": True,
            },
        )
        staff.set_password("StaffPass123!")
        staff.save()
        return staff

    def _create_demo_customer(self):
        customer, _ = User.objects.update_or_create(
            username="demo_customer",
            defaults={
                "email": "demo@example.com",
                "first_name": "Demo",
                "last_name": "Customer",
                "is_staff": False,
                "is_superuser": False,
                "is_active": True,
            },
        )
        customer.set_password("DemoPass123!")
        customer.save()
        return customer

    def _create_address(self, **kwargs):
        user = kwargs.pop("user")
        address, _ = Address.objects.update_or_create(
            user=user,
            full_name=kwargs["full_name"],
            address_line1=kwargs["address_line1"],
            defaults=kwargs,
        )
        return address

    def _create_discount_codes(self):
        DiscountCode.objects.update_or_create(
            code="SAVE10",
            defaults={"percentage": Decimal("10.00"), "is_active": True},
        )
        DiscountCode.objects.update_or_create(
            code="GLOW15",
            defaults={"percentage": Decimal("15.00"), "is_active": True},
        )

    def _create_reviews(self, customer):
        review_items = [
            (
                "nea-radiance-serum",
                5,
                "Beautiful lightweight texture and it gives the skin a healthy glow without feeling sticky.",
            ),
            (
                "nea-gentle-cleanser",
                5,
                "Very comfortable daily cleanser. It leaves my skin clean but still soft.",
            ),
            (
                "nea-daily-shield-sunscreen",
                4,
                "Easy to wear every morning and layers nicely over moisturizer.",
            ),
        ]
        for slug, rating, comment in review_items:
            product = Product.objects.get(slug=slug)
            Review.objects.update_or_create(
                user=customer,
                product=product,
                defaults={"rating": rating, "comment": comment},
            )

    def _create_quiz_results(self, customer):
        scenarios = [
            ("dry", "dehydration", "high", "moderate"),
            ("normal", "dark_spots", "medium", "simple"),
        ]
        for skin_type, main_concern, sensitivity, routine_preference in scenarios:
            recommendations, routine_steps, explanation = build_recommendations(
                skin_type,
                main_concern,
                sensitivity,
                routine_preference,
            )
            result, _ = QuizResult.objects.update_or_create(
                user=customer,
                skin_type=skin_type,
                main_concern=main_concern,
                sensitivity=sensitivity,
                routine_preference=routine_preference,
                defaults={
                    "recommended_products_snapshot": [
                        {
                            "id": product.id,
                            "name": product.name,
                            "slug": product.slug,
                            "price": str(product.price),
                        }
                        for product in recommendations
                    ],
                    "routine_steps": routine_steps,
                    "explanation": explanation,
                },
            )
            result.recommended_products.set(recommendations)

    def _create_contact_messages(self):
        messages = [
            {
                "name": "Rana K.",
                "email": "rana@example.com",
                "subject": "Sensitive skin routine",
                "message": "Can you recommend a gentle routine for dry and sensitive skin?",
                "is_resolved": False,
            },
            {
                "name": "Maya H.",
                "email": "maya@example.com",
                "subject": "Shipping to Saida",
                "message": "I want to confirm the delivery timing for orders going to Saida.",
                "is_resolved": True,
            },
        ]
        for payload in messages:
            ContactMessage.objects.update_or_create(
                email=payload["email"],
                subject=payload["subject"],
                defaults=payload,
            )

    def _create_demo_orders(self, customer, address):
        order_specs = [
            {
                "marker": "demo-pending-order",
                "status": Order.STATUS_PENDING,
                "payment_status": Order.PAYMENT_PENDING,
                "discount_code": "SAVE10",
                "discount_percentage": Decimal("10.00"),
                "discount_amount": Decimal("5.30"),
                "delivery_fee": Decimal("4.00"),
                "total_price": Decimal("51.70"),
                "items": [
                    ("nea-radiance-serum", 1, Decimal("34.00")),
                    ("nea-gentle-cleanser", 1, Decimal("20.00")),
                ],
            },
            {
                "marker": "demo-delivered-order",
                "status": Order.STATUS_DELIVERED,
                "payment_status": Order.PAYMENT_PAID,
                "discount_code": "",
                "discount_percentage": Decimal("0.00"),
                "discount_amount": Decimal("0.00"),
                "delivery_fee": Decimal("4.00"),
                "total_price": Decimal("55.00"),
                "items": [
                    ("nea-deep-moisture-cream", 1, Decimal("33.00")),
                    ("nea-daily-shield-sunscreen", 1, Decimal("29.00")),
                ],
            },
        ]

        for spec in order_specs:
            order, _ = Order.objects.update_or_create(
                user=customer,
                address=address,
                status=spec["status"],
                total_price=spec["total_price"],
                defaults={
                    "payment_method": Order.METHOD_CASH_ON_DELIVERY,
                    "payment_status": spec["payment_status"],
                    "delivery_fee": spec["delivery_fee"],
                    "discount_code": spec["discount_code"],
                    "discount_percentage": spec["discount_percentage"],
                    "discount_amount": spec["discount_amount"],
                },
            )
            order.items.all().delete()
            order.payment_records.all().delete()

            for slug, quantity, price in spec["items"]:
                product = Product.objects.get(slug=slug)
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    product_name=product.name,
                    quantity=quantity,
                    price_at_purchase=price,
                )

            PaymentRecord.objects.create(
                order=order,
                provider="manual_cash_on_delivery",
                transaction_id=spec["marker"],
                amount=spec["total_price"],
                status=spec["payment_status"],
                raw_response={"seeded": True},
            )

    def _create_demo_cart(self, customer):
        cart, _ = Cart.objects.update_or_create(
            user=customer,
            is_active=True,
            defaults={},
        )
        cart.items.all().delete()

        cart_items = [
            ("nea-hydrating-toner", 1),
            ("nea-hydrogel-eye-patches", 1),
        ]
        for slug, quantity in cart_items:
            product = Product.objects.get(slug=slug)
            CartItem.objects.create(
                cart=cart,
                product=product,
                quantity=quantity,
                unit_price=product.price,
            )
