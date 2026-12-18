from django.urls import path
from .views import JobListView, SavedJobView, ApplicationView ,InterviewView

urlpatterns = [
    path("jobs/", JobListView.as_view(), name="job-list"),
    path("saved-jobs/", SavedJobView.as_view(), name="saved-jobs"),
    path("saved-jobs/<int:job_id>/", SavedJobView.as_view(), name="remove-saved-job"),
    path("applications/", ApplicationView.as_view(), name="applications"),
    path("interviews/", InterviewView.as_view(), name="interviews"),
    path(
    "interviews/<int:interview_id>/",
    InterviewView.as_view(),
    name="interview-detail"
              ),
    
]