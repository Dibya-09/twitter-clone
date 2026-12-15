 import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>Welcome, {username}!</h2>
      <p>The feed will appear here.</p>
      <button onClick={handleLogout}>Log out</button>
    </div>
  );
}