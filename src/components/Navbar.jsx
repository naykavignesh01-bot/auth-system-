import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>

      {user && (
        <button onClick={logout} style={{ marginLeft: "auto" }}>
          Logout
        </button>
      )}
    </div>
  );
}