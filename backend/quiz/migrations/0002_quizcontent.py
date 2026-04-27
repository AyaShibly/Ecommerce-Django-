from django.db import migrations, models

import quiz.models


class Migration(migrations.Migration):

    dependencies = [
        ('quiz', '0001_initial'),
    ]

    operations = [
        migrations.CreateModel(
            name='QuizContent',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('hero_eyebrow', models.CharField(default='Skin quiz', max_length=80)),
                ('hero_title', models.CharField(default='Find a routine for your skin', max_length=255)),
                ('hero_description', models.TextField(default='Answer four focused questions and get a personalized routine from the store catalog.')),
                ('image_label', models.CharField(default='Guided skin consultation', max_length=120)),
                ('questions', models.JSONField(blank=True, default=quiz.models.default_quiz_questions)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
        ),
    ]
