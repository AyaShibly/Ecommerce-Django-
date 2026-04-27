from rest_framework import generics, permissions, status
from rest_framework.response import Response

from .models import QuizContent, QuizResult
from .serializers import QuizContentSerializer, QuizResultSerializer, QuizSubmitSerializer


class QuizSubmitView(generics.CreateAPIView):
    serializer_class = QuizSubmitSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        result = serializer.save()
        data = QuizResultSerializer(result, context={'request': request}).data
        return Response(data, status=status.HTTP_201_CREATED)


class QuizResultListView(generics.ListAPIView):
    serializer_class = QuizResultSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return QuizResult.objects.filter(user=self.request.user).prefetch_related(
            'recommended_products',
            'recommended_products__category',
        )


class QuizContentView(generics.RetrieveAPIView):
    serializer_class = QuizContentSerializer
    permission_classes = [permissions.AllowAny]

    def get_object(self):
        return QuizContent.load()
