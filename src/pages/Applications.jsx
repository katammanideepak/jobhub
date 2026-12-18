import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://127.0.0.1:8000/api/applications/",
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch applications");
        }

        setApplications(data);
      } catch (error) {
        console.error(error);
        toast.error("Unable to load applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="applications-page">
      <h1>My Applications</h1>

      {loading ? (
        <p>Loading applications...</p>
      ) : applications.length === 0 ? (
        <p>You haven't applied for any jobs yet.</p>
      ) : (
        <div className="applications-container">
          {applications.map((job) => (
            <div className="application-card" key={job.application_id}>
              <h2>{job.title}</h2>

              <p>
                <strong>Company:</strong> {job.company}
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

              <p className="application-status">
                <strong>Status:</strong> {job.status}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applications;