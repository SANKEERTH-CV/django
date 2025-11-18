from django.urls import path, include
from .views import SignUpView, ProfileView

urlpatterns = [
    path('accounts/', include('django.contrib.auth.urls')),
    path('accounts/signup/', SignUpView.as_view(), name='signup'),
    path('accounts/profile/', ProfileView.as_view(), name='profile'),
]
