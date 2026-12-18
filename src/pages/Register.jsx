
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [errorname, setErrorname] = useState("");
  const [errorpassword, setErrorpassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const valid = async () => {
    let isValid = true;

    if (name.trim() === "") {
      setErrorname("Please enter your name");
      isValid = false;
    } else {
      setErrorname("");
    }

    if (!mail.includes("@") || !mail.includes(".")) {
      setError("Invalid Email");
      isValid = false;
    } else {
      setError("");
    }

    if (
      password.length < 6 ||
      (!password.includes("@") &&
        !password.includes("#") &&
        !password.includes("&") &&
        !password.includes("$"))
    ) {
      setErrorpassword(
        "Password must be at least 6 characters and contain a special character"
      );
      isValid = false;
    } else {
      setErrorpassword("");
    }

    if (!isValid) return;

    try {
      setLoading(true);

      const response = await fetch(
        "http://127.0.0.1:8000/api/register/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name.trim(),
            email: mail.trim(),
            password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.email?.[0] ||
          data.username?.[0] ||
          data.password?.[0] ||
          data.detail ||
          "Registration failed"
        );
        return;
      }

      alert("Registration successful!");
      navigate("/login");

    } catch (err) {
      console.error(err);
      alert("Unable to connect to Django server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registermain">
      <div className="registerbox">
        <form
          className="registerfield"
          onSubmit={(e) => {
            e.preventDefault();
            valid();
          }}
        >
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <span style={{ color: "red" }}>{errorname}</span>

          <label htmlFor="mail">Email</label>
          <input
            id="mail"
            type="email"
            placeholder="Enter your email"
            value={mail}
            onChange={(e) => setMail(e.target.value)}
          />

          <span style={{ color: "red" }}>{error}</span>

          <label htmlFor="password">Create a Password</label>
          <input
            id="password"
            type="password"
            placeholder="Create a new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span style={{ color: "red" }}>{errorpassword}</span>

          <p>
            If you are a User?{" "}
            <Link className="registerlink" to="/login">
              Login
            </Link>
          </p>

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>

      </form>
    </div>
    </div >
  );
}

export default Register;
