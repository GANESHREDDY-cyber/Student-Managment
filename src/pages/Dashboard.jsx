// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalClubs: 15,
    totalRegistrations: 0,
  });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const totalStudents = users.length;
    const totalRegistrations = users.reduce((sum, u) => sum + (u.clubs?.length || 0), 0);
    setStats({ totalStudents, totalClubs: 15, totalRegistrations });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Dashboard Overview</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>{stats.totalStudents}</h3>
          <p>Registered Students</p>
        </div>
        <div style={cardStyle}>
          <h3>{stats.totalClubs}</h3>
          <p>Total Clubs</p>
        </div>
        <div style={cardStyle}>
          <h3>{stats.totalRegistrations}</h3>
          <p>Total Club Registrations</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  width: "200px",
  padding: "20px",
  background: "white",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};
