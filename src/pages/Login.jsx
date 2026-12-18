
import { useState } from "react";
import "./Style.css";
import { useNavigate, Link } from "react-router-dom";

function Login({ setUser }) {
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const check = async (e) => {
    e.preventDefault();
    setError("");

    if (!mail.trim() || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://127.0.0.1:8000/api/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: mail.trim(),
            password: password
          })
        }
      );

      const data = await response.json();
      console.log("Login status:", response.status);
      console.log("Received token:", data.token);
       console.log("Login API response:", data);
       console.log("User name:", data.user?.name);

      if (!response.ok) {
        setError(
          data.non_field_errors?.[0] ||
          data.email?.[0] ||
          data.password?.[0] ||
          "Invalid email or password"
        );
        return;
      }

      // Save the authentication token
      localStorage.setItem("token", data.token);

      // Save basic user details (not the password)
      localStorage.setItem("user", JSON.stringify(data.user));

      // Update React user state
      setUser(data.user);

      navigate("/");

    } catch (err) {
      console.error(err);
      setError("Unable to connect to Django server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="Loginmain">
      <div className="Loginbox">
        <form className="loginfield" onSubmit={check}>

          <label htmlFor="userEmail">Email</label>
          <input
            id="userEmail"
            type="email"
            placeholder="Enter your email"
            value={mail}
            onChange={(e) => setMail(e.target.value)}
          />

          <br />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span style={{ color: "red", fontSize: "12px" }}>
            {error}
          </span>

          <p>
            Don't have an account?
            <Link className="registerlink" to="/register">
              Register
            </Link>
          </p>

          <button className="loginbutton" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;
