from products.models import Product


ROUTINE_LENGTHS = {
    'simple': 3,
    'moderate': 4,
    'complete': 5,
}

BASE_STEPS = ['cleanser', 'serum', 'moisturizer', 'sunscreen', 'treatment']


def _score_product(product, skin_type, main_concern, sensitivity):
    score = 0
    if skin_type in (product.suitable_skin_types or []):
        score += 3
    if main_concern in (product.target_concerns or []):
        score += 4
    if sensitivity == 'high':
        score += 3 if product.is_for_sensitive_skin else -4
    elif product.is_for_sensitive_skin:
        score += 1
    if product.stock > 0:
        score += 1
    return score


def build_recommendations(skin_type, main_concern, sensitivity, routine_preference):
    desired_steps = BASE_STEPS[: ROUTINE_LENGTHS.get(routine_preference, 3)]
    if sensitivity == 'high':
        desired_steps = [step for step in desired_steps if step != 'treatment']

    products = list(
        Product.objects.filter(is_active=True, stock__gt=0)
        .select_related('category')
        .order_by('step_order', 'name')
    )
    recommendations = []
    routine_steps = []

    for step in desired_steps:
        candidates = [product for product in products if product.product_type == step]
        if not candidates and step == 'serum':
            candidates = [product for product in products if product.product_type == 'treatment']
        if not candidates:
            continue
        best = sorted(
            candidates,
            key=lambda product: _score_product(product, skin_type, main_concern, sensitivity),
            reverse=True,
        )[0]
        if best not in recommendations:
            recommendations.append(best)
            routine_steps.append(
                {
                    'step': step,
                    'product_id': best.id,
                    'product_name': best.name,
                    'instructions': _step_instruction(step),
                }
            )

    explanation = _build_explanation(skin_type, main_concern, sensitivity, routine_preference)
    return recommendations, routine_steps, explanation


def _step_instruction(step):
    instructions = {
        'cleanser': 'Use as the first step to clean the skin gently.',
        'serum': 'Apply after cleansing to target your main concern.',
        'moisturizer': 'Apply to support the skin barrier and lock in hydration.',
        'sunscreen': 'Use every morning as the final skincare step.',
        'treatment': 'Use at night as tolerated, especially if sensitivity is low or medium.',
    }
    return instructions.get(step, 'Use as directed.')


def _build_explanation(skin_type, main_concern, sensitivity, routine_preference):
    parts = [
        f'This routine is built for {skin_type} skin with {main_concern.replace("_", " ")} as the main concern.',
        f'The routine is {routine_preference}, so it keeps the number of steps appropriate.',
    ]
    if sensitivity == 'high':
        parts.append('High sensitivity was selected, so soothing and barrier-friendly products are prioritized.')
    return ' '.join(parts)
