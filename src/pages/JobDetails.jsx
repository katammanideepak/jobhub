import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
function JobDetails() {
  const location = useLocation();

  const job = location.state;

  if (!job) {
    return <h2>No job selected</h2>;
  }

  const handleApply = async () => {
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
 <div className="jobdetails-card">
    <h2>{job.role}</h2>

    <p>
        <strong>Skills:</strong> {job.skills}
    </p>

    <p>
        <strong>Salary:</strong> {job.stipend}
    </p>

    <p>
        <strong>Job Type:</strong> {job.jobtitle}
    </p>

    <button
        className="apply-now-btn"
        onClick={handleApply}
    >
        Apply Now
    </button>
</div>
  );
}

export default JobDetails;