from decimal import Decimal
from pathlib import Path
import shutil

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

from products.models import Category, Product, ProductVariant, Review
from users.models import Address


class Command(BaseCommand):
    help = 'Seed demo skincare products, categories, reviews, and a demo customer.'

    def handle(self, *args, **options):
        media_products = Path(settings.MEDIA_ROOT) / 'products'
        media_products.mkdir(parents=True, exist_ok=True)

        image_sources = {
            'nea-radiance-serum.jpeg': Path(r'C:\Users\hp\Downloads\WhatsApp Image 2026-04-22 at 1.20.55 PM.jpeg'),
            'nea-hydrating-toner.jpeg': Path(r'C:\Users\hp\Downloads\WhatsApp Image 2026-04-22 at 1.20.56 PM.jpeg'),
            'nea-routine-kit.jpeg': Path(r'C:\Users\hp\Downloads\WhatsApp Image 2026-04-22 at 1.20.55 PM (1).jpeg'),
        }

        for filename, source in image_sources.items():
            if source.exists():
                shutil.copyfile(source, media_products / filename)

        categories = {
            'cleansers': Category.objects.update_or_create(
                slug='cleansers',
                defaults={
                    'name': 'Cleansers',
                    'description': 'Gentle daily cleansers that remove buildup without stripping the skin barrier.',
                },
            )[0],
            'toners': Category.objects.update_or_create(
                slug='toners',
                defaults={
                    'name': 'Toners',
                    'description': 'Balancing hydration layers that prepare skin for serum and moisturizer.',
                },
            )[0],
            'serums': Category.objects.update_or_create(
                slug='serums',
                defaults={
                    'name': 'Serums',
                    'description': 'Targeted formulas for glow, dark spots, dehydration, pores, and blemishes.',
                },
            )[0],
            'moisturizers': Category.objects.update_or_create(
                slug='moisturizers',
                defaults={
                    'name': 'Moisturizers',
                    'description': 'Barrier-supporting creams and gels for soft, comfortable skin.',
                },
            )[0],
            'sunscreens': Category.objects.update_or_create(
                slug='sunscreens',
                defaults={
                    'name': 'Sunscreens',
                    'description': 'Daily SPF protection with elegant textures for every morning routine.',
                },
            )[0],
            'sets': Category.objects.update_or_create(
                slug='sets',
                defaults={
                    'name': 'Sets',
                    'description': 'Curated skincare kits for easy routines and gifting.',
                },
            )[0],
        }

        products = [
            {
                'slug': 'nea-radiance-serum',
                'name': 'Nea Radiance Serum',
                'description': (
                    'A lightweight glow serum designed to brighten dull-looking skin, smooth texture, and support a more even tone. '
                    'The silky water-gel finish layers well under moisturizer and sunscreen, making it ideal for morning routines.'
                ),
                'price': Decimal('34.00'),
                'stock': 28,
                'image': 'products/nea-radiance-serum.jpeg',
                'category': categories['serums'],
                'suitable_skin_types': ['normal', 'dry', 'combination', 'oily'],
                'target_concerns': ['dullness', 'dark_spots', 'dehydration'],
                'is_for_sensitive_skin': True,
                'product_type': 'serum',
                'step_order': 2,
                'variant': ('30 ml', 'NEA-SER-RAD-30'),
            },
            {
                'slug': 'nea-hydrating-toner',
                'name': 'Nea Hydrating Toner',
                'description': (
                    'A calming hydration toner that helps balance the skin after cleansing. '
                    'It leaves skin fresh, soft, and ready for treatment steps without a sticky finish.'
                ),
                'price': Decimal('24.00'),
                'stock': 35,
                'image': 'products/nea-hydrating-toner.jpeg',
                'category': categories['toners'],
                'suitable_skin_types': ['normal', 'dry', 'combination', 'oily'],
                'target_concerns': ['dehydration', 'redness', 'dullness'],
                'is_for_sensitive_skin': True,
                'product_type': 'toner',
                'step_order': 2,
                'variant': ('150 ml', 'NEA-TON-HYD-150'),
            },
            {
                'slug': 'nea-natural-skin-care-set',
                'name': 'Nea Natural Skin Care Set',
                'description': (
                    'A simple starter kit for building a balanced skincare ritual. '
                    'Includes daily essentials selected for clean, vegan, cruelty-free care and a soft barrier-friendly routine.'
                ),
                'price': Decimal('72.00'),
                'stock': 14,
                'image': 'products/nea-routine-kit.jpeg',
                'category': categories['sets'],
                'suitable_skin_types': ['normal', 'dry', 'combination', 'oily'],
                'target_concerns': ['dehydration', 'dullness', 'redness'],
                'is_for_sensitive_skin': True,
                'product_type': 'other',
                'step_order': 6,
                'variant': ('3 piece set', 'NEA-SET-NAT-3'),
            },
            {
                'slug': 'nea-gentle-cream-cleanser',
                'name': 'Nea Gentle Cream Cleanser',
                'description': (
                    'A non-stripping cream cleanser for morning and evening use. '
                    'It removes daily buildup while keeping the skin barrier comfortable and calm.'
                ),
                'price': Decimal('22.00'),
                'stock': 42,
                'image': 'products/nea-hydrating-toner.jpeg',
                'category': categories['cleansers'],
                'suitable_skin_types': ['dry', 'normal', 'combination'],
                'target_concerns': ['dehydration', 'redness', 'sensitivity'],
                'is_for_sensitive_skin': True,
                'product_type': 'cleanser',
                'step_order': 1,
                'variant': ('120 ml', 'NEA-CLE-CRE-120'),
            },
            {
                'slug': 'nea-clarifying-gel-cleanser',
                'name': 'Nea Clarifying Gel Cleanser',
                'description': (
                    'A fresh gel cleanser for oily and combination skin. '
                    'It helps reduce excess shine and keeps pores feeling clean without a tight finish.'
                ),
                'price': Decimal('21.00'),
                'stock': 38,
                'image': 'products/nea-hydrating-toner.jpeg',
                'category': categories['cleansers'],
                'suitable_skin_types': ['oily', 'combination'],
                'target_concerns': ['acne', 'pores'],
                'is_for_sensitive_skin': False,
                'product_type': 'cleanser',
                'step_order': 1,
                'variant': ('120 ml', 'NEA-CLE-GEL-120'),
            },
            {
                'slug': 'nea-barrier-repair-moisturizer',
                'name': 'Nea Barrier Repair Moisturizer',
                'description': (
                    'A comforting moisturizer for dry, sensitive, or stressed skin. '
                    'The cushiony texture supports the moisture barrier and leaves skin soft without heaviness.'
                ),
                'price': Decimal('32.00'),
                'stock': 31,
                'image': 'products/nea-radiance-serum.jpeg',
                'category': categories['moisturizers'],
                'suitable_skin_types': ['dry', 'normal', 'combination'],
                'target_concerns': ['dehydration', 'redness', 'sensitivity'],
                'is_for_sensitive_skin': True,
                'product_type': 'moisturizer',
                'step_order': 3,
                'variant': ('50 ml', 'NEA-MOI-BAR-50'),
            },
            {
                'slug': 'nea-lightweight-gel-moisturizer',
                'name': 'Nea Lightweight Gel Moisturizer',
                'description': (
                    'A breathable gel moisturizer for oily and combination skin. '
                    'It gives lightweight hydration, wears well under SPF, and helps skin feel balanced.'
                ),
                'price': Decimal('29.00'),
                'stock': 33,
                'image': 'products/nea-hydrating-toner.jpeg',
                'category': categories['moisturizers'],
                'suitable_skin_types': ['oily', 'combination', 'normal'],
                'target_concerns': ['acne', 'pores', 'dehydration'],
                'is_for_sensitive_skin': True,
                'product_type': 'moisturizer',
                'step_order': 3,
                'variant': ('50 ml', 'NEA-MOI-GEL-50'),
            },
            {
                'slug': 'nea-daily-mineral-spf',
                'name': 'Nea Daily Mineral SPF 50',
                'description': (
                    'A daily mineral sunscreen with a soft, skin-comfort finish. '
                    'It protects morning routines and pairs well with serums and moisturizers.'
                ),
                'price': Decimal('30.00'),
                'stock': 45,
                'image': 'products/nea-radiance-serum.jpeg',
                'category': categories['sunscreens'],
                'suitable_skin_types': ['normal', 'dry', 'combination', 'oily'],
                'target_concerns': ['dark_spots', 'redness', 'dullness'],
                'is_for_sensitive_skin': True,
                'product_type': 'sunscreen',
                'step_order': 4,
                'variant': ('50 ml', 'NEA-SPF-MIN-50'),
            },
            {
                'slug': 'nea-blemish-calm-treatment',
                'name': 'Nea Blemish Calm Treatment',
                'description': (
                    'A targeted night treatment for blemish-prone skin. '
                    'Best for low to medium sensitivity routines that need extra support for acne and visible pores.'
                ),
                'price': Decimal('28.00'),
                'stock': 26,
                'image': 'products/nea-radiance-serum.jpeg',
                'category': categories['serums'],
                'suitable_skin_types': ['oily', 'combination'],
                'target_concerns': ['acne', 'pores'],
                'is_for_sensitive_skin': False,
                'product_type': 'treatment',
                'step_order': 5,
                'variant': ('20 ml', 'NEA-TRT-BLE-20'),
            },
        ]

        removed_demo_slugs = [
            'nea-dew-balance-essence',
            'nea-glow-renewal-drops',
            'nea-calm-hydration-milk',
            'nea-even-tone-night-serum',
        ]
        Product.objects.filter(slug__in=removed_demo_slugs).delete()

        created_products = []
        for item in products:
            variant_size, variant_sku = item.pop('variant')
            product, _ = Product.objects.update_or_create(slug=item['slug'], defaults=item)
            ProductVariant.objects.update_or_create(
                sku=variant_sku,
                defaults={
                    'product': product,
                    'size': variant_size,
                    'price': product.price,
                    'stock': product.stock,
                    'is_active': True,
                },
            )
            created_products.append(product)

        User = get_user_model()
        customer, _ = User.objects.update_or_create(
            username='demo_customer',
            defaults={
                'email': 'demo@example.com',
                'first_name': 'Demo',
                'last_name': 'Customer',
            },
        )
        customer.set_password('DemoPass123!')
        customer.save()

        Address.objects.update_or_create(
            user=customer,
            full_name='Demo Customer',
            defaults={
                'phone': '+96170000000',
                'address_line1': 'Demo Street 12',
                'address_line2': 'Apartment 4',
                'city': 'Beirut',
                'state': '',
                'postal_code': '0000',
                'country': 'Lebanon',
                'is_default': True,
            },
        )

        Review.objects.update_or_create(
            user=customer,
            product=created_products[0],
            defaults={
                'rating': 5,
                'comment': 'Soft texture, pretty glow, and easy to layer under moisturizer.',
            },
        )
        Review.objects.update_or_create(
            user=customer,
            product=created_products[1],
            defaults={
                'rating': 5,
                'comment': 'Feels refreshing and calm after cleansing.',
            },
        )

        self.stdout.write(self.style.SUCCESS('Seeded demo skincare shop data.'))
        self.stdout.write('Demo login: demo_customer / DemoPass123!')
