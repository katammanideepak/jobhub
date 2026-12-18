
import { useEffect, useState } from "react";
import { toast } from "react-toastify";


function Interview() {
  const [interviews, setInterviews] = useState([]);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("Online");

  useEffect(() => {
  const fetchInterviews = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://127.0.0.1:8000/api/interviews/",
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Unable to fetch interviews");
      }

      setInterviews(data);

    } catch (error) {
      console.error(error);
      toast.error("Unable to load interviews");
    }
  };

  fetchInterviews();
}, []);
 const handleAddInterview = async (e) => {
  e.preventDefault();

  if (!company.trim() || !role.trim() || !date || !time) {
    toast.warning("Please fill all the fields");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://127.0.0.1:8000/api/interviews/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          company: company.trim(),
          role: role.trim(),
          date,
          time,
          type,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data);
      toast.error("Unable to add interview");
      return;
    }

    setInterviews((previous) => [
      ...previous,
      data.interview,
    ]);

    setCompany("");
    setRole("");
    setDate("");
    setTime("");
    setType("Online");

    toast.success(data.message);

  } catch (error) {
    console.error(error);
    toast.error("Unable to connect to server");
  }
};
 const handleStatusChange = async (id, newStatus) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://127.0.0.1:8000/api/interviews/${id}/`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      toast.error("Unable to update status");
      return;
    }

    setInterviews((previous) =>
      previous.map((item) =>
        item.id === id ? data : item
      )
    );

    toast.success("Interview status updated!");

  } catch (error) {
    console.error(error);
    toast.error("Unable to connect to server");
  }
};
 const handleDelete = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://127.0.0.1:8000/api/interviews/${id}/`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Token ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      toast.error(data.error || "Unable to delete interview");
      return;
    }

    setInterviews((previous) =>
      previous.filter((item) => item.id !== id)
    );

    toast.success("Interview deleted!");

  } catch (error) {
    console.error(error);
    toast.error("Unable to connect to server");
  }
};

  return (
    <div className="interview-page">

      <h1>My Interviews</h1>
      <p className="interview-subtitle">
        Manage your interview schedules and track their status.
      </p>

      {/* Add Interview Form */}
      <div className="interview-form-box">
        <h2>Schedule an Interview</h2>

        <form onSubmit={handleAddInterview}>

          <div className="interview-form-grid">

            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                placeholder="Enter company name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Job Role</label>
              <input
                type="text"
                placeholder="Enter job role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Interview Date</label>
              <input
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Interview Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Interview Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>

          </div>

          <button type="submit" className="add-interview-btn">
            Add Interview
          </button>

        </form>
      </div>

      {/* Interview List */}
      <div className="interview-list-section">

        <h2>Interview Schedule ({interviews.length})</h2>

        {interviews.length === 0 ? (
          <div className="no-interviews">
            <h3>No interviews scheduled yet.</h3>
            <p>Add your first interview using the form above.</p>
          </div>
        ) : (

          <div className="interview-container">

            {interviews.map((item) => (

              <div className="interview-card" key={item.id}>

                <div className="interview-card-header">
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                  </div>

                  <span
                    className={`interview-status ${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="interview-details">
                  <p>
                    <strong>Date:</strong> {item.date}
                  </p>

                  <p>
                    <strong>Time:</strong> {item.time}
                  </p>

                  <p>
                    <strong>Type:</strong> {item.type}
                  </p>
                </div>

                <div className="interview-actions">

                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleStatusChange(item.id, e.target.value)
                    }
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                  <button
                    className="delete-interview-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Interview;
