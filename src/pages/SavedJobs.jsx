import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch saved jobs from Django
  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          toast.warning("Please login to view saved jobs!");
          return;
        }

        const response = await fetch(
          "http://127.0.0.1:8000/api/saved-jobs/",
          {
            headers: {
              Authorization: `Token ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch saved jobs");
        }

        setSavedJobs(data);

      } catch (error) {
        console.error(error);
        toast.error("Unable to load saved jobs");
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, []);

  // Remove saved job from PostgreSQL
  const handleRemove = async (jobId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://127.0.0.1:8000/api/saved-jobs/${jobId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Token ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Unable to remove job");
        return;
      }

      setSavedJobs((previous) =>
        previous.filter((job) => job.id !== jobId)
      );

      toast.success("Job removed successfully!");

    } catch (error) {
      console.error(error);
      toast.error("Unable to connect to server");
    }
  };

 const handleApply = async (job) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.warning("Please login first!");
      return;
    }

    const response = await fetch(
      "http://127.0.0.1:8000/api/applications/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          job: job.id,
        }),
      }
    );

    const data = await response.json();

    console.log("Application status:", response.status);
    console.log("Application response:", data);

    if (!response.ok) {
      toast.error(data.error || "Unable to apply for this job");
      return;
    }

    if (response.status === 200) {
      toast.warning(data.message);
      return;
    }

    toast.success(data.message);

  } catch (error) {
    console.error("Apply error:", error);
    toast.error("Unable to connect to server");
  }
};

  return (
    <div className="savedjobs-page">
      <h1>Saved Jobs</h1>

      {loading ? (
        <p>Loading saved jobs...</p>
      ) : savedJobs.length === 0 ? (
        <p>No saved jobs yet.</p>
      ) : (
        <div className="savedjobs-container">

          {savedJobs.map((job) => (
            <div className="job-card" key={job.id}>

              <h2>{job.title}</h2>

              <p>
                <strong>Company:</strong> {job.company}
              </p>

              <p>
                <strong>Location:</strong> {job.location}
              </p>

              <p>
                <strong>Skills:</strong> {job.skills}
              </p>

              <p>
                <strong>Salary:</strong> {job.salary || "Not specified"}
              </p>

              <p>
                <strong>Job Type:</strong> {job.job_type}
              </p>

              <button
                className="apply-btn"
                onClick={() => handleApply(job)}
              >
                Apply
              </button>
 
              <button
                className="save-btnn"
                onClick={() => handleRemove(job.id)}
              >
                Remove Saved Job
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default SavedJobs;