from django.conf import settings
from django.db import models

from products.models import Product


def default_quiz_questions():
    return [
        {
            'key': 'skin_type',
            'eyebrow': 'Skin profile',
            'title': 'What is your skin type?',
            'description': 'Pick the answer that feels true on most days, before applying products.',
            'options': [
                {'label': 'Oily', 'value': 'oily', 'icon': '01', 'helper': 'Shiny through the day, especially around the T-zone.'},
                {'label': 'Dry', 'value': 'dry', 'icon': '02', 'helper': 'Feels tight, rough, or needs richer comfort.'},
                {'label': 'Combination', 'value': 'combination', 'icon': '03', 'helper': 'Oily in some areas, dry or balanced in others.'},
                {'label': 'Normal', 'value': 'normal', 'icon': '04', 'helper': 'Generally balanced with few daily changes.'},
            ],
        },
        {
            'key': 'main_concern',
            'eyebrow': 'Main focus',
            'title': 'What should your routine focus on?',
            'description': 'Choose one priority so your recommendations stay focused and useful.',
            'options': [
                {'label': 'Acne', 'value': 'acne', 'icon': 'AC', 'helper': 'Breakouts, congestion, or blemish-prone skin.'},
                {'label': 'Dark spots', 'value': 'dark_spots', 'icon': 'DS', 'helper': 'Uneven tone or marks left after blemishes.'},
                {'label': 'Redness', 'value': 'redness', 'icon': 'RD', 'helper': 'Visible flushing or easily reactive skin.'},
                {'label': 'Dehydration', 'value': 'dehydration', 'icon': 'HY', 'helper': 'Tightness, fine dehydration lines, or dull texture.'},
                {'label': 'Dullness', 'value': 'dullness', 'icon': 'GL', 'helper': 'Skin looks tired and needs more radiance.'},
                {'label': 'Pores', 'value': 'pores', 'icon': 'PR', 'helper': 'Visible pores, shine, or uneven texture.'},
            ],
        },
        {
            'key': 'sensitivity',
            'eyebrow': 'Comfort level',
            'title': 'How sensitive is your skin?',
            'description': 'This helps keep the routine gentle enough for your skin barrier.',
            'options': [
                {'label': 'Low', 'value': 'low', 'icon': 'L', 'helper': 'Usually tolerates new products well.'},
                {'label': 'Medium', 'value': 'medium', 'icon': 'M', 'helper': 'Sometimes reacts, but not constantly.'},
                {'label': 'High', 'value': 'high', 'icon': 'H', 'helper': 'Often stings, flushes, or needs extra care.'},
            ],
        },
        {
            'key': 'routine_preference',
            'eyebrow': 'Routine style',
            'title': 'How many steps do you prefer?',
            'description': 'Choose the pace you will actually enjoy using every day.',
            'options': [
                {'label': 'Simple', 'value': 'simple', 'icon': '3', 'helper': 'A focused routine with the essentials.'},
                {'label': 'Moderate', 'value': 'moderate', 'icon': '4', 'helper': 'A little more targeted without feeling long.'},
                {'label': 'Complete', 'value': 'complete', 'icon': '5', 'helper': 'A full ritual with treatment support.'},
            ],
        },
    ]


class QuizResult(models.Model):
    SKIN_TYPE_CHOICES = [
        ('oily', 'Oily'),
        ('dry', 'Dry'),
        ('combination', 'Combination'),
        ('normal', 'Normal'),
    ]
    CONCERN_CHOICES = [
        ('acne', 'Acne'),
        ('dark_spots', 'Dark spots'),
        ('redness', 'Redness'),
        ('dehydration', 'Dehydration'),
        ('dullness', 'Dullness'),
        ('pores', 'Pores'),
    ]
    SENSITIVITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]
    ROUTINE_CHOICES = [
        ('simple', 'Simple'),
        ('moderate', 'Moderate'),
        ('complete', 'Complete'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='quiz_results',
    )
    skin_type = models.CharField(max_length=20, choices=SKIN_TYPE_CHOICES)
    main_concern = models.CharField(max_length=30, choices=CONCERN_CHOICES)
    sensitivity = models.CharField(max_length=20, choices=SENSITIVITY_CHOICES)
    routine_preference = models.CharField(max_length=20, choices=ROUTINE_CHOICES)
    recommended_products = models.ManyToManyField(
        Product,
        blank=True,
        related_name='quiz_results',
    )
    recommended_products_snapshot = models.JSONField(default=list, blank=True)
    routine_steps = models.JSONField(default=list, blank=True)
    explanation = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        owner = self.user or 'Guest'
        return f'{owner} quiz result - {self.created_at:%Y-%m-%d}'


class QuizContent(models.Model):
    hero_eyebrow = models.CharField(max_length=80, default='Skin quiz')
    hero_title = models.CharField(max_length=255, default='Find a routine for your skin')
    hero_description = models.TextField(
        default='Answer four focused questions and get a personalized routine from the store catalog.'
    )
    image_label = models.CharField(max_length=120, default='Guided skin consultation')
    questions = models.JSONField(default=default_quiz_questions, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        instance, _ = cls.objects.get_or_create(pk=1)
        return instance

    def __str__(self):
        return 'Quiz content'
