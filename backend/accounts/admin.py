from django.contrib import admin
from .models import UserProfile, RecruiterProfile

admin.site.register(UserProfile)
admin.site.register(RecruiterProfile)