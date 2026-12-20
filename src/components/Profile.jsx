
import { useState } from "react";
import "../App.css";

function Profile({ onComplete }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    hostel: "",
    room: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() ||
        !form.college.trim() || !form.hostel.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid college email.");
      return;
    }

    setError("");
    onComplete(form);
  }

  return (
    <div className="profile-page">
      <nav className="navbar">
        <h2 className="logo">swiggy<span>.</span></h2>
        <p>Campus Kitchen</p>
      </nav>

      <div className="profile-container">
        <div className="profile-intro">
          <p className="tagline">WELCOME TO YOUR CAMPUS KITCHEN</p>
          <h1>Let's get to know you.</h1>
          <p>
            Create your student profile to get started with
            your personalised campus meal experience.
          </p>
          <div className="profile-emoji">🍱</div>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <h2>Create your profile</h2>
          <p className="form-subtitle">Your details, your meal journey.</p>

          <label>Full Name *</label>
          <input name="name" placeholder="Enter your full name"
            value={form.name} onChange={handleChange} />

          <label>College Email *</label>
          <input name="email" type="email"
            placeholder="Enter your college email"
            value={form.email} onChange={handleChange} />

          <label>College / University *</label>
          <input name="college" placeholder="Enter your college name"
            value={form.college} onChange={handleChange} />

          <label>Hostel / Residence *</label>
          <input name="hostel" placeholder="Enter hostel or residence name"
            value={form.hostel} onChange={handleChange} />

          <label>Room Number (Optional)</label>
          <input name="room" placeholder="Enter room number"
            value={form.room} onChange={handleChange} />

          {error && <p className="error-message">{error}</p>}

          <button type="submit">Continue to membership →</button>

          <p className="terms">Your details are used for this prototype demo.</p>
        </form>
      </div>
    </div>
  );
}

export default Profile;
