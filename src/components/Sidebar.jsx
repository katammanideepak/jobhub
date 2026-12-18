import { NavLink, useNavigate } from "react-router-dom";

import WorkIcon from "@mui/icons-material/Work";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import PersonIcon from "@mui/icons-material/Person";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from '@mui/icons-material/Dashboard';

function Sidebar({ setUser }) {

  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setUser(null);

  navigate("/login");
};
  const field = [
    {
      title:"Dashboard",
      link:"/",
      icon:<DashboardIcon/>
    },
    {
      title: "Applications",
      link: "/applications",
      icon: <WorkIcon />
    },
    {
      title: "Interview",
      link: "/interview",
      icon: <QuestionAnswerIcon />
    },
    {
      title: "Job Details",
      link: "/jobdetails",
      icon: <BusinessCenterIcon />
    },
    {
      title: "Jobs",
      link: "/jobs",
      icon: <HomeWorkIcon />
    },
    {
      title: "Profile",
      link: "/profile",
      icon: <PersonIcon />
    },
    {
      title: "Saved Jobs",
      link: "/savedjobs",
      icon: <BookmarkIcon />
    }
  ];

  return (
    <div className="sidebar">

      {field.map((item, index) => (
        <NavLink
          key={index}
          to={item.link}
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <span className="sidebar-icon">
            {item.icon}
          </span>

          <span>
            {item.title}
          </span>
        </NavLink>
      ))}

      {/* Logout Button */}
      <button className="sidebar-link logout-button" onClick={handleLogout}>
        <span className="sidebar-icon">
          <LogoutIcon />
        </span>

        <span>
          Logout
        </span>
      </button>

    </div>
  );
}

export default Sidebar;