from rest_framework import serializers

from products.serializers import ProductListSerializer

from .models import QuizContent, QuizResult, default_quiz_questions
from .services import build_recommendations


EXPECTED_STRUCTURE = {
    question['key']: [option['value'] for option in question['options']]
    for question in default_quiz_questions()
}


class QuizSubmitSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizResult
        fields = ['skin_type', 'main_concern', 'sensitivity', 'routine_preference']

    def create(self, validated_data):
        request = self.context.get('request')
        products, routine_steps, explanation = build_recommendations(**validated_data)
        result = QuizResult.objects.create(
            user=request.user if request and request.user.is_authenticated else None,
            routine_steps=routine_steps,
            explanation=explanation,
            recommended_products_snapshot=[
                {
                    'id': product.id,
                    'name': product.name,
                    'slug': product.slug,
                    'price': str(product.price),
                    'product_type': product.product_type,
                }
                for product in products
            ],
            **validated_data,
        )
        result.recommended_products.set(products)
        return result


class QuizResultSerializer(serializers.ModelSerializer):
    recommended_products = ProductListSerializer(many=True, read_only=True)

    class Meta:
        model = QuizResult
        fields = [
            'id',
            'skin_type',
            'main_concern',
            'sensitivity',
            'routine_preference',
            'recommended_products',
            'recommended_products_snapshot',
            'routine_steps',
            'explanation',
            'created_at',
        ]
        read_only_fields = fields


class QuizContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizContent
        fields = ['hero_eyebrow', 'hero_title', 'hero_description', 'image_label', 'questions', 'updated_at']
        read_only_fields = ['updated_at']

    def validate_questions(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError('Questions must be a list.')
        if len(value) != len(EXPECTED_STRUCTURE):
            raise serializers.ValidationError('The quiz must keep the same number of steps.')

        seen_keys = set()
        for question in value:
            if not isinstance(question, dict):
                raise serializers.ValidationError('Each question must be an object.')
            key = question.get('key')
            if key not in EXPECTED_STRUCTURE:
                raise serializers.ValidationError(f'Unsupported question key: {key}')
            seen_keys.add(key)
            if not question.get('title') or not question.get('description'):
                raise serializers.ValidationError(f'{key} must include a title and description.')
            options = question.get('options')
            if not isinstance(options, list) or not options:
                raise serializers.ValidationError(f'{key} must include options.')
            expected_values = EXPECTED_STRUCTURE[key]
            values = [option.get('value') for option in options if isinstance(option, dict)]
            if values != expected_values:
                raise serializers.ValidationError(
                    f'{key} option values must stay in this order: {", ".join(expected_values)}.'
                )
            for option in options:
                if not option.get('label') or not option.get('helper') or not option.get('icon'):
                    raise serializers.ValidationError(f'Each option in {key} needs label, helper, and icon.')
        if seen_keys != set(EXPECTED_STRUCTURE.keys()):
            raise serializers.ValidationError('All quiz steps must be present.')
        return value
