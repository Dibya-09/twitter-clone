import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [form, setForm] = useState({
    username: "",
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // runs on every keystroke: updates only the field being typed in
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser reloading the page
    setError("");
    setSuccess("");
    try {
      await axios.post("/api/auth/signup", form);
      setSuccess("Account created! Login comes next.");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="container">
      <h2>Create your account</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        <input name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="password" type="password" placeholder="Password (6+ characters)" value={form.password} onChange={handleChange} />
        <button type="submit">Sign up</button>
      </form>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}