from django.contrib import admin

from .models import QuizContent, QuizResult


@admin.register(QuizResult)
class QuizResultAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'skin_type', 'main_concern', 'sensitivity', 'routine_preference', 'created_at']
    list_filter = ['skin_type', 'main_concern', 'sensitivity', 'routine_preference', 'created_at']
    search_fields = ['user__username', 'explanation']
    readonly_fields = [
        'recommended_products_snapshot',
        'routine_steps',
        'explanation',
        'created_at',
    ]
    filter_horizontal = ['recommended_products']


@admin.register(QuizContent)
class QuizContentAdmin(admin.ModelAdmin):
    list_display = ['hero_title', 'updated_at']
    readonly_fields = ['updated_at']
