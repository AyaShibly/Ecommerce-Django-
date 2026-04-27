from decimal import Decimal
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand

from products.models import Category, Product, ProductVariant


class Command(BaseCommand):
    help = "Import the live Nea catalog with real product images and quiz metadata."

    def handle(self, *args, **options):
        media_products = Path(settings.MEDIA_ROOT) / "products"

        categories = {
            "cleansers": Category.objects.update_or_create(
                slug="cleansers",
                defaults={
                    "name": "Cleansers",
                    "description": "Daily cleansing essentials that refresh the skin without leaving it stripped.",
                },
            )[0],
            "toners": Category.objects.update_or_create(
                slug="toners",
                defaults={
                    "name": "Toners",
                    "description": "Balancing hydration layers that prep the skin after cleansing.",
                },
            )[0],
            "serums": Category.objects.update_or_create(
                slug="serums",
                defaults={
                    "name": "Serums",
                    "description": "Targeted formulas designed for brightness, hydration, and visible skin tone support.",
                },
            )[0],
            "moisturizers": Category.objects.update_or_create(
                slug="moisturizers",
                defaults={
                    "name": "Moisturizers",
                    "description": "Comforting creams and lightweight barrier-care hydrators for day and night.",
                },
            )[0],
            "sunscreens": Category.objects.update_or_create(
                slug="sunscreens",
                defaults={
                    "name": "Sunscreens",
                    "description": "Daily SPF protection to help keep routines consistent and skin protected.",
                },
            )[0],
            "eye-care": Category.objects.update_or_create(
                slug="eye-care",
                defaults={
                    "name": "Eye Care",
                    "description": "Targeted care for hydration, smoothness, and a fresher under-eye look.",
                },
            )[0],
            "treatments": Category.objects.update_or_create(
                slug="treatments",
                defaults={
                    "name": "Treatments",
                    "description": "Focused add-ons for texture, congestion, nourishment, and weekly reset care.",
                },
            )[0],
            "sets": Category.objects.update_or_create(
                slug="sets",
                defaults={
                    "name": "Sets",
                    "description": "Curated rituals that make daily skincare simple and beautifully cohesive.",
                },
            )[0],
        }

        products = [
            {
                "slug": "nea-gentle-cleanser",
                "name": "Nea Gentle Cleanser",
                "description": (
                    "A soft everyday cleanser that lifts away sunscreen, sweat, and buildup while keeping the skin calm. "
                    "It suits balanced, dry, and sensitive routines that need a clean feel without tightness."
                ),
                "price": Decimal("20.00"),
                "stock": 42,
                "image_name": "nea-gentle-cleanser-tall.jpeg",
                "category": categories["cleansers"],
                "suitable_skin_types": ["dry", "normal", "combination"],
                "target_concerns": ["dehydration", "redness"],
                "is_for_sensitive_skin": True,
                "product_type": "cleanser",
                "step_order": 1,
                "variant_size": "100 ml",
                "variant_sku": "NEA-CLE-GEN-100",
            },
            {
                "slug": "nea-hydrating-face-wash",
                "name": "Nea Hydrating Face Wash",
                "description": (
                    "A fresh gel-essence wash that cleanses lightly while leaving the skin comfortable and balanced. "
                    "It works especially well for combination and normal skin that wants hydration without heaviness."
                ),
                "price": Decimal("22.00"),
                "stock": 35,
                "image_name": "nea-hydrating-face-wash.jpeg",
                "category": categories["cleansers"],
                "suitable_skin_types": ["normal", "combination", "oily"],
                "target_concerns": ["dehydration", "pores"],
                "is_for_sensitive_skin": True,
                "product_type": "cleanser",
                "step_order": 1,
                "variant_size": "150 ml",
                "variant_sku": "NEA-CLE-HFW-150",
            },
            {
                "slug": "nea-hydrating-toner",
                "name": "Nea Hydrating Toner",
                "description": (
                    "A comforting toner that helps restore freshness after cleansing and layers hydration back into the skin. "
                    "It is ideal for routines focused on softness, balance, and barrier comfort."
                ),
                "price": Decimal("24.00"),
                "stock": 38,
                "image_name": "nea-hydrating-toner-fresh.jpeg",
                "category": categories["toners"],
                "suitable_skin_types": ["dry", "normal", "combination", "oily"],
                "target_concerns": ["dehydration", "redness", "dullness"],
                "is_for_sensitive_skin": True,
                "product_type": "toner",
                "step_order": 2,
                "variant_size": "150 ml",
                "variant_sku": "NEA-TON-HYD-150",
            },
            {
                "slug": "nea-radiance-serum",
                "name": "Nea Radiance Serum",
                "description": (
                    "A lightweight brightening serum made to bring back glow and help the skin look smoother and more even. "
                    "It fits easily into morning or evening routines and pairs well with moisturizer and SPF."
                ),
                "price": Decimal("34.00"),
                "stock": 30,
                "image_name": "nea-radiance-serum.jpeg",
                "category": categories["serums"],
                "suitable_skin_types": ["dry", "normal", "combination", "oily"],
                "target_concerns": ["dark_spots", "dullness", "dehydration"],
                "is_for_sensitive_skin": True,
                "product_type": "serum",
                "step_order": 3,
                "variant_size": "30 ml",
                "variant_sku": "NEA-SER-RAD-030",
            },
            {
                "slug": "nea-clarifying-clay-mask",
                "name": "Nea Clarifying Clay Mask",
                "description": (
                    "A purifying clay treatment designed to help lift excess oil and leave skin feeling cleaner and smoother. "
                    "It works best for congested, combination, and oily routines that want a weekly reset."
                ),
                "price": Decimal("27.00"),
                "stock": 24,
                "image_name": "nea-clarifying-clay-mask.jpeg",
                "category": categories["treatments"],
                "suitable_skin_types": ["oily", "combination"],
                "target_concerns": ["acne", "pores"],
                "is_for_sensitive_skin": False,
                "product_type": "treatment",
                "step_order": 4,
                "variant_size": "75 ml",
                "variant_sku": "NEA-TRT-CLM-075",
            },
            {
                "slug": "nea-barrier-repair-moisturizer",
                "name": "Nea Barrier Repair Moisturizer",
                "description": (
                    "A silky moisturizer made to support the skin barrier and keep daily hydration steady. "
                    "It suits sensitive, dehydrated, and redness-prone skin that needs a calm, cushiony finish."
                ),
                "price": Decimal("31.00"),
                "stock": 29,
                "image_name": "nea-barrier-repair-moisturizer.jpeg",
                "category": categories["moisturizers"],
                "suitable_skin_types": ["dry", "normal", "combination"],
                "target_concerns": ["dehydration", "redness"],
                "is_for_sensitive_skin": True,
                "product_type": "moisturizer",
                "step_order": 5,
                "variant_size": "50 ml",
                "variant_sku": "NEA-MOI-BAR-050",
            },
            {
                "slug": "nea-deep-moisture-cream",
                "name": "Nea Deep Moisture Cream",
                "description": (
                    "A richer cream for skin that needs extra comfort, glow, and longer-lasting softness. "
                    "It is especially helpful for dry skin, nighttime routines, and seasons when the barrier feels depleted."
                ),
                "price": Decimal("33.00"),
                "stock": 26,
                "image_name": "nea-deep-moisture-cream.jpeg",
                "category": categories["moisturizers"],
                "suitable_skin_types": ["dry", "normal"],
                "target_concerns": ["dehydration", "dullness", "redness"],
                "is_for_sensitive_skin": True,
                "product_type": "moisturizer",
                "step_order": 5,
                "variant_size": "50 ml",
                "variant_sku": "NEA-MOI-DMC-050",
            },
            {
                "slug": "nea-daily-shield-sunscreen",
                "name": "Nea Daily Shield Sunscreen",
                "description": (
                    "A daily SPF essential that helps protect the skin while keeping the finish comfortable and wearable. "
                    "It rounds out morning routines and supports care plans for tone, redness, and long-term skin health."
                ),
                "price": Decimal("29.00"),
                "stock": 33,
                "image_name": "nea-daily-shield-sunscreen.jpeg",
                "category": categories["sunscreens"],
                "suitable_skin_types": ["dry", "normal", "combination", "oily"],
                "target_concerns": ["dark_spots", "redness", "dullness"],
                "is_for_sensitive_skin": True,
                "product_type": "sunscreen",
                "step_order": 6,
                "variant_size": "50 ml",
                "variant_sku": "NEA-SUN-DSS-050",
            },
            {
                "slug": "nea-hydrogel-eye-patches",
                "name": "Nea Hydrogel Eye Patches",
                "description": (
                    "Cooling hydrogel patches that help the under-eye area feel refreshed, hydrated, and visibly smoother. "
                    "They are an easy prep step before makeup, events, or mornings when the eye area looks tired."
                ),
                "price": Decimal("26.00"),
                "stock": 20,
                "image_name": "nea-hydrogel-eye-patches.jpeg",
                "category": categories["eye-care"],
                "suitable_skin_types": ["dry", "normal", "combination", "oily"],
                "target_concerns": ["dehydration", "dullness", "dark_spots"],
                "is_for_sensitive_skin": True,
                "product_type": "other",
                "step_order": 7,
                "variant_size": "60 patches",
                "variant_sku": "NEA-EYE-HGP-060",
            },
            {
                "slug": "nea-revive-eye-cream",
                "name": "Nea Revive Eye Cream",
                "description": (
                    "A smooth eye cream formulated to soften the feel of dryness and bring a brighter rested look to the eye area. "
                    "Its lightweight finish makes it easy to wear morning or night."
                ),
                "price": Decimal("25.00"),
                "stock": 21,
                "image_name": "nea-revive-eye-cream.jpeg",
                "category": categories["eye-care"],
                "suitable_skin_types": ["dry", "normal", "combination", "oily"],
                "target_concerns": ["dark_spots", "dullness", "dehydration"],
                "is_for_sensitive_skin": True,
                "product_type": "other",
                "step_order": 7,
                "variant_size": "15 ml",
                "variant_sku": "NEA-EYE-REC-015",
            },
            {
                "slug": "nea-balancing-face-oil",
                "name": "Nea Balancing Face Oil",
                "description": (
                    "A nourishing face oil that adds softness and a healthy glow while helping the skin feel sealed-in and comfortable. "
                    "It is best for drier routines or evening rituals that need an extra finishing layer."
                ),
                "price": Decimal("30.00"),
                "stock": 18,
                "image_name": "nea-balancing-face-oil.jpeg",
                "category": categories["treatments"],
                "suitable_skin_types": ["dry", "normal"],
                "target_concerns": ["dehydration", "dullness"],
                "is_for_sensitive_skin": True,
                "product_type": "other",
                "step_order": 8,
                "variant_size": "20 ml",
                "variant_sku": "NEA-TRT-FAO-020",
            },
            {
                "slug": "nea-everyday-ritual-set",
                "name": "Nea Everyday Ritual Set",
                "description": (
                    "A curated Nea lineup featuring the daily essentials for a calm, polished skincare rhythm. "
                    "It is ideal for gifting or building a full starter routine with cleanser, wash, cream, and SPF together."
                ),
                "price": Decimal("78.00"),
                "stock": 12,
                "image_name": "nea-everyday-ritual-set.jpeg",
                "category": categories["sets"],
                "suitable_skin_types": ["dry", "normal", "combination", "oily"],
                "target_concerns": ["dehydration", "dullness", "redness"],
                "is_for_sensitive_skin": True,
                "product_type": "other",
                "step_order": 9,
                "variant_size": "4 piece set",
                "variant_sku": "NEA-SET-EVR-004",
            },
        ]

        active_slugs = {item["slug"] for item in products}

        for item in products:
            variant_size = item.pop("variant_size")
            variant_sku = item.pop("variant_sku")
            image_name = item.pop("image_name")
            image_path = media_products / image_name
            if not image_path.exists():
                raise FileNotFoundError(f"Missing product image: {image_path}")

            product, _ = Product.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    **item,
                    "image": f"products/{image_name}",
                    "is_active": True,
                },
            )
            ProductVariant.objects.update_or_create(
                sku=variant_sku,
                defaults={
                    "product": product,
                    "size": variant_size,
                    "price": product.price,
                    "stock": product.stock,
                    "is_active": True,
                },
            )

        Product.objects.filter(name__startswith="Nea").exclude(slug__in=active_slugs).update(
            is_active=False,
            stock=0,
        )

        self.stdout.write(self.style.SUCCESS("Imported Nea live catalog products."))
