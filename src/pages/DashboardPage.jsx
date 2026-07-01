import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="center">
      <div className="white-box">
        <h2>Dashboard</h2>

        <p>Welcome, {user?.email}</p>

        <button onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>

        <button
          onClick={() => navigate("/profile")}
          style={{ marginTop: "10px" }}
        >
          Profile
        </button>

        <button
          onClick={handleLogout}
          style={{ marginTop: "10px", background: "red" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}