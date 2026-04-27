from django.urls import path

from .views import QuizContentView, QuizResultListView, QuizSubmitView

urlpatterns = [
    path('quiz/', QuizSubmitView.as_view(), name='quiz-submit'),
    path('quiz/content/', QuizContentView.as_view(), name='quiz-content'),
    path('quiz/results/', QuizResultListView.as_view(), name='quiz-results'),
]
