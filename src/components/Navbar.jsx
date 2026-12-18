import { Link } from "react-router-dom";
import ReorderIcon from "@mui/icons-material/Reorder";

function Navbar({ user, onMenuClick }) {
  return (
    <header>
      <nav className="navbar">
        <div className="linkmain">
          <img
            className="logo"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3hj7hcjsz40mDnaFSiJZb8HXgnjFN1OFxzLwB4ocVnQ&s=10"
            alt="JobHub logo"
          />
          <Link className = "link" to="/">
          Dashboard
          </Link>
          <Link className="link" to="/applications">
            Applications
          </Link>

          <Link className="link" to="/jobs">
            Jobs
          </Link>

          <Link className="link" to="/interview">
            Interview
          </Link>

          <Link className="link" to="/profile">
            Profile
          </Link>

          {user ? (
            <span >Welcome User ? {user.name}</span>
          ) : (
            <Link className="link" to="/login">
              Login
            </Link>
          )}

          <button className="morelink" onClick={onMenuClick}>
            <ReorderIcon />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;