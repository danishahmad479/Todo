from django.urls import path
from .views import *

urlpatterns = [
    path('register/', RegisterApi.as_view()),
    path('login/', LoginApi.as_view()),
    path('task/',TaskApi.as_view()),
    path('profile/', UserProfileAPIView.as_view()),

]
