
import "./Style.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

function Dashboard() {
  const { user } = useOutletContext();

  const [savedJobs, setSavedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [availableJobs, setAvailableJobs] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        const headers = {
          Authorization: `Token ${token}`,
        };

        const [savedResponse, applicationResponse, jobsResponse] =
          await Promise.all([
            fetch("http://127.0.0.1:8000/api/saved-jobs/", {
              headers,
            }),

            fetch("http://127.0.0.1:8000/api/applications/", {
              headers,
            }),

            fetch("http://127.0.0.1:8000/api/jobs/"),
          ]);

        if (
          !savedResponse.ok ||
          !applicationResponse.ok ||
          !jobsResponse.ok
        ) {
          throw new Error("Unable to fetch dashboard data");
        }

        const savedData = await savedResponse.json();
        const applicationData = await applicationResponse.json();
        const jobsData = await jobsResponse.json();

        setSavedJobs(savedData);
        setApplications(applicationData);
        setAvailableJobs(jobsData.length);

      } catch (error) {
        console.error("Dashboard API error:", error);
      }
    };

    fetchDashboardData();
  }, []);
  const stats = [
    {
      title: "Available Jobs",
      count: availableJobs,
      icon: "💼",
      link: "/jobs"
    },
    {
      title: "Saved Jobs",
      count: savedJobs.length,
      icon: "🔖",
      link: "/savedjobs"
    },
    {
      title: "Applied Jobs",
      count: applications.length,
      icon: "📄",
      link: "/applications"
    },
    {
      title: "Interviews",
      count: 0,
      icon: "📅",
      link: "/interview"
    }
  ];

  return (
    <div className="mainDashboard">

      {/* Welcome Section */}
      <section className="dashboardContent">

        <div>
          <h1>
            Welcome, {user?.name || "user"}!
          </h1>

          <p>
            Manage your job applications and prepare for interviews.
          </p>
        </div>

        <Link to="/jobs" className="exploreJobs">
          Explore Jobs
        </Link>

      </section>

      {/* Statistics */}
      <h2 className="dashboardTitle">Dashboard Overview</h2>

      <div className="dashboardCards">

        {stats.map((item, index) => (
          <Link to={item.link} className="dashboardCard" key={index}>

            <div className="cardTop">
              <span>{item.icon}</span>
              <h2>{item.count}</h2>
            </div>

            <h3>{item.title}</h3>

            <p>View Details →</p>

          </Link>
        ))}

      </div>

      {/* Bottom Section */}
      <div className="dashboardBottom">

        <div className="dashboardBox">

          <h2>Recent Applications</h2>

          {applications.length === 0 ? (
            <p className="noData">
              No applications yet. Start applying for jobs!
            </p>
          ) : (
            applications.slice(0, 3).map((job, index) => (
              <div className="recentJob" key={index}>
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.skills}</p>
                </div>

                <span>Applied</span>
              </div>
            ))
          )}

          <Link to="/applications" className="viewAll">
            View All Applications →
          </Link>

        </div>

        <div className="dashboardBox">

          <h2>Quick Actions</h2>

          <Link to="/jobs" className="quickLink">
            💼 Find Jobs
          </Link>

          <Link to="/savedjobs" className="quickLink">
            🔖 View Saved Jobs
          </Link>

          <Link to="/profile" className="quickLink">
            👤 Update Profile
          </Link>

          <Link to="/interview" className="quickLink">
            📅 View Interviews
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
