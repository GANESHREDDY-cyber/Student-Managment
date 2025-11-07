import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const profilePic = user.profilePic || "";

  // Logout confirmation
  const handleLogout = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");
  if (confirmLogout) {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    window.location.href = "/login"; // full redirect to login page
  }
};

  

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img
          src="https://tse2.mm.bing.net/th/id/OIP.8w6rWGBpBHLkTx5lKQ8mZQHaHa?pid=Api&P=0&h=180"
          alt="logo"
          className="logo"
        />
        <h2>Student Activity Platform</h2>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/clubs">Clubs</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/remarks">Remarks</Link></li>
        <li><Link to="/reference">Reference</Link></li>
        <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
      </ul>

      {profilePic && (
        <div className="nav-profile">
          <img src={profilePic} alt="Profile" className="nav-profile-pic" />
          <span>{user.firstName}</span>
        </div>
      )}
    </nav>
  );
}
