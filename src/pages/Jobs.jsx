import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Jobs() {
  const navigate = useNavigate();

  const [jobavailable, setJobavailable] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch jobs from Django / PostgreSQL
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/jobs/"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch jobs");
        }

        const data = await response.json();

        // Convert Django field names into the names
        // currently used by your React job cards.
        const formattedJobs = data.map((job) => ({
          id: job.id,
          role: job.title,
          company: job.company,
          location: job.location,
          skills: job.skills,
          stipend: job.salary,
          jobtitle: job.job_type,
          description: job.description
        }));

        setJobavailable(formattedJobs);
      } catch (err) {
        console.error("Jobs API error:", err);
        setError("Unable to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Load saved jobs temporarily from localStorage.
  // We'll replace this with a Django API in the next step.
  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );
    setSavedJobs(saved);
  }, []);

const saveJob = async (job) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.warning("Please login first!");
      return;
    }

    const response = await fetch(
      "http://127.0.0.1:8000/api/saved-jobs/",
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

    console.log("Save Job Status:", response.status);
    console.log("Save Job Response:", data);

    if (!response.ok) {
      toast.error(data.error || "Unable to save job");
      return;
    }

    toast.success(data.message);
  } catch (error) {
    console.error("Save Job Error:", error);
    toast.error("Unable to connect to server");
  }
};
  return (
    <div className="jobs-page">
      <h1>Available Jobs</h1>

      {loading && <p>Loading jobs...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && jobavailable.length === 0 && (
        <p>No jobs available currently.</p>
      )}

      <div className="jobs-container">
        {jobavailable.map((item) => (
          <div className="job-card" key={item.id}>
            <h2>{item.role}</h2>

            <p>
              <strong>Company:</strong> {item.company}
            </p>

            <p>
              <strong>Location:</strong> {item.location}
            </p>

            <p>
              <strong>Skills:</strong> {item.skills}
            </p>

            <p>
              <strong>Salary:</strong> {item.stipend || "Not specified"}
            </p>

            <p>
              <strong>Job Type:</strong> {item.jobtitle}
            </p>

            <div className="job-buttons">
              <button
                className="view-btn"
                onClick={() =>
                  navigate("/Jobdetails", { state: item })
                }
              >
                View Details
              </button>

              <button
                className="save-btn"
                onClick={() => saveJob(item)}
              >
                Save Job
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;