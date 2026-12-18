from rest_framework import serializers
from .models import Job, SavedJob, Application , Interview


class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = "__all__"


class SavedJobSerializer(serializers.ModelSerializer):
    class Meta:
        model = SavedJob
        fields = "__all__"


class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = "__all__"

class InterviewSerializer(serializers.ModelSerializer):

    class Meta:
        model = Interview
        fields = [
            "id",
            "company",
            "role",
            "date",
            "time",
            "type",
            "status",
            "created_at",
        ]
        read_only_fields = ["id",  "created_at"]