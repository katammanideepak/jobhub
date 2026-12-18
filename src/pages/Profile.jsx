
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState("");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [resume, setResume] = useState(null);
  const [resumeName, setResumeName] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch existing profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://127.0.0.1:8000/api/profile/",
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch profile");
        }

        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setLocation(data.location || "");
        setEducation(data.education || "");
        setSkills(data.skills || "");
        setGithub(data.github || "");
        setLinkedin(data.linkedin || "");

        // Existing uploaded resume
        setResumeName(
          data.resume ? data.resume.split("/").pop() : ""
        );

      } catch (error) {
        console.error("Profile error:", error);
        toast.error("Unable to load profile");
      }
    };

    fetchProfile();
  }, []);

  // Select resume
  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (!allowedTypes.includes(file.type)) {
        toast.error("Please select a PDF or DOCX file");
        e.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error("Resume must be smaller than 5 MB");
        e.target.value = "";
        return;
      }

      setResume(file);
      setResumeName(file.name);
    }
  };

  // Save profile and resume
  const handleSave = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      toast.warning("Please enter your name and email");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("location", location);
      formData.append("education", education);
      formData.append("skills", skills);
      formData.append("github", github);
      formData.append("linkedin", linkedin);

      if (resume instanceof File) {
        formData.append("resume", resume);
      }

      const response = await fetch(
        "http://127.0.0.1:8000/api/profile/",
        {
          method: "PUT",
          headers: {
            Authorization: `Token ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data);
        toast.error("Unable to update profile");
        return;
      }

      if (data.profile?.resume) {
        setResumeName(data.profile.resume.split("/").pop());
      }

      setResume(null);
      toast.success("Profile updated successfully!");

    } catch (error) {
      console.error("Profile update error:", error);
      toast.error("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <h1>My Profile</h1>
        <p>Manage your personal information and professional details.</p>
      </div>

      <form className="profile-form" onSubmit={handleSave}>
        <section className="profile-section">
          <h2>Personal Information</h2>

          <div className="profile-grid">
            <div className="profile-field">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="profile-field">
              <label>Email Address *</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="profile-field">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="profile-field">
              <label>Location</label>
              <input
                type="text"
                placeholder="e.g. Hyderabad"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="profile-section">
          <h2>Education & Skills</h2>

          <div className="profile-field">
            <label>Education</label>
            <input
              type="text"
              placeholder="e.g. B.Tech - Computer Science"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
            />
          </div>

          <div className="profile-field">
            <label>Technical Skills</label>
            <textarea
              rows="3"
              placeholder="e.g. Python, HTML, CSS, JavaScript, React, SQL"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </div>
        </section>

        <section className="profile-section">
          <h2>Professional Links</h2>

          <div className="profile-grid">
            <div className="profile-field">
              <label>GitHub Profile</label>
              <input
                type="url"
                placeholder="https://github.com/username"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
              />
            </div>

            <div className="profile-field">
              <label>LinkedIn Profile</label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/username"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="profile-section">
          <h2>Resume</h2>

          <div className="profile-field">
            <label>Upload Resume (PDF or DOCX, max 5 MB)</label>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResumeChange}
            />

            {resumeName && (
              <p className="resume-name">
                Resume: {resumeName}
              </p>
            )}
          </div>
        </section>

        <button
          type="submit"
          className="save-profile-btn"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}

export default Profile;
