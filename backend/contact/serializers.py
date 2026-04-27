from rest_framework import serializers

from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    website = serializers.CharField(required=False, write_only=True, allow_blank=True)

    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'subject', 'message', 'website', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError('Invalid submission.')
        return value

    def validate_message(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError('Message must be at least 10 characters.')
        return value

    def create(self, validated_data):
        validated_data.pop('website', None)
        return super().create(validated_data)
