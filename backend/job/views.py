from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Job
from .serializers import JobSerializer
from .models import Job, SavedJob, Application


class JobListView(generics.ListAPIView):
    queryset = Job.objects.all().order_by("-created_at")
    serializer_class = JobSerializer
    permission_classes = [AllowAny]

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication
from .models import Job, SavedJob
from .serializers import JobSerializer


class SavedJobView(APIView):

    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    # Get saved jobs of logged-in user
    def get(self, request):
        saved_jobs = SavedJob.objects.filter(
            user=request.user
        ).select_related("job")

        jobs = [saved.job for saved in saved_jobs]

        serializer = JobSerializer(jobs, many=True)

        return Response(serializer.data)

    # Save a job
    def post(self, request):
        job_id = request.data.get("job")

        try:
            job = Job.objects.get(id=job_id)
        except Job.DoesNotExist:
            return Response(
                {"error": "Job not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        saved_job, created = SavedJob.objects.get_or_create(
            user=request.user,
            job=job
        )

        if not created:
            return Response(
                {"message": "Job already saved"},
                status=status.HTTP_200_OK
            )

        return Response(
            {"message": "Job saved successfully"},
            status=status.HTTP_201_CREATED
        )

    # Remove a saved job
    def delete(self, request, job_id):
        deleted, _ = SavedJob.objects.filter(
            user=request.user,
            job_id=job_id
        ).delete()

        if deleted:
            return Response(
                {"message": "Job removed successfully"},
                status=status.HTTP_200_OK
            )

        return Response(
            {"error": "Saved job not found"},
            status=status.HTTP_404_NOT_FOUND
        )
class ApplicationView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    # Get all applications of the logged-in user
    def get(self, request):
        applications = Application.objects.filter(
            user=request.user
        ).select_related("job").order_by("-applied_at")

        data = []

        for application in applications:
            job_data = JobSerializer(application.job).data

            job_data["application_id"] = application.id
            job_data["status"] = application.status

            data.append(job_data)

        return Response(data)

    # Apply for a job
    def post(self, request):
        job_id = request.data.get("job")

        try:
            job = Job.objects.get(id=job_id)
        except Job.DoesNotExist:
            return Response(
                {"error": "Job not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        application, created = Application.objects.get_or_create(
            user=request.user,
            job=job
        )

        if not created:
            return Response(
                {"message": "You have already applied for this job"},
                status=status.HTTP_200_OK
            )

        return Response(
            {"message": "Application submitted successfully"},
            status=status.HTTP_201_CREATED
        )
from .models import Job, SavedJob, Application, Interview
from .serializers import JobSerializer, InterviewSerializer
class InterviewView(APIView):

    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    # Get interviews of logged-in user
    def get(self, request):
        interviews = Interview.objects.filter(
            user=request.user
        ).order_by("date", "time")

        serializer = InterviewSerializer(
            interviews,
            many=True
        )

        return Response(serializer.data)

    # Add a new interview
    def post(self, request):
        serializer = InterviewSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(user=request.user)

            return Response(
                {
                    "message": "Interview added successfully",
                    "interview": serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # Update interview status
    def patch(self, request, interview_id):
        try:
            interview = Interview.objects.get(
                id=interview_id,
                user=request.user
            )
        except Interview.DoesNotExist:
            return Response(
                {"error": "Interview not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = InterviewSerializer(
            interview,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # Delete interview
    def delete(self, request, interview_id):
        try:
            interview = Interview.objects.get(
                id=interview_id,
                user=request.user
            )
        except Interview.DoesNotExist:
            return Response(
                {"error": "Interview not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        interview.delete()

        return Response(
            {"message": "Interview deleted successfully"},
            status=status.HTTP_200_OK
        )