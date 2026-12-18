from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework import serializers
from .models import UserProfile

class LoginSerializer(serializers.Serializer):

    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):

        email = data["email"]
        password = data["password"]

        try:
            user_obj = User.objects.get(email=email)

        except User.DoesNotExist:
            raise serializers.ValidationError(
                "Invalid email or password"
            )

        user = authenticate(
            username=user_obj.username,
            password=password
        )

        if not user:
            raise serializers.ValidationError(
                "Invalid email or password"
            )

        data["user"] = user

        return data
class ProfileSerializer(serializers.ModelSerializer):
    name = serializers.CharField(
        source="user.first_name",
        required=False,
        allow_blank=True
    )
    email = serializers.EmailField(
        source="user.email",
        required=False
    )

    class Meta:
        model = UserProfile
        fields = [
            "name",
            "email",
            "phone",
            "location",
            "education",
            "skills",
            "github",
            "linkedin",
            "resume",
        ]

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", {})

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()

        user = instance.user
        user.first_name = user_data.get("first_name", user.first_name)
        user.email = user_data.get("email", user.email)
        user.save()

        return instance