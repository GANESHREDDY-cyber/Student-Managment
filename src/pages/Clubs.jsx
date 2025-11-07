// src/pages/Clubs.jsx
import { useState } from "react";
import ClubCard from "../components/ClubCard";

export default function Clubs() {
  const [clubs, setClubs] = useState([
    { name: "Music Club", description: "Explore vocals, instruments, and stage performance.", instructor: "Mr. Ramesh", registered: 15 },
    { name: "Dance Club", description: "Perform freestyle, classical, and modern dance.", instructor: "Ms. Kavya", registered: 12 },
    { name: "Drama Club", description: "Learn acting, direction, and stage production.", instructor: "Mr. Arjun", registered: 10 },
    { name: "Sports Club", description: "Cricket, football, volleyball, athletics, and more.", instructor: "Mr. Rajesh", registered: 25 },
    { name: "Coding Club", description: "Work on hackathons and build innovative software.", instructor: "Ms. Priya", registered: 30 },
    { name: "Art Club", description: "Painting, sketching, and creative crafts.", instructor: "Mr. Akhil", registered: 18 },
    { name: "Photography Club", description: "Learn photography and editing.", instructor: "Mr. Venkat", registered: 8 },
    { name: "Robotics Club", description: "Design and build robots using sensors and AI.", instructor: "Mr. Teja", registered: 22 },
    { name: "Literary Club", description: "Debate, write poetry, and storytelling.", instructor: "Ms. Sneha", registered: 14 },
    { name: "Science Club", description: "Innovate and experiment for a better tomorrow.", instructor: "Mr. Vivek", registered: 20 },
    { name: "Eco Club", description: "Promote sustainability and environmental care.", instructor: "Ms. Anjali", registered: 9 },
    { name: "Gaming Club", description: "Participate in eSports and game design.", instructor: "Mr. Sameer", registered: 11 },
    { name: "Film Club", description: "Cinematography and short film creation.", instructor: "Mr. Ravi", registered: 13 },
    { name: "Cooking Club", description: "Discover recipes and culinary arts.", instructor: "Ms. Pooja", registered: 7 },
    { name: "Fitness Club", description: "Yoga, workouts, and healthy living tips.", instructor: "Ms. Keerthi", registered: 19 },
  ]);

  const [selectedClub, setSelectedClub] = useState(null);

  const handleRegister = (clubName) => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) return alert("Please login first.");

    if (!currentUser.clubs) currentUser.clubs = [];
    if (currentUser.clubs.includes(clubName)) return alert("Already registered!");

    currentUser.clubs.push(clubName);
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updated = users.map((u) => (u.id === currentUser.id ? currentUser : u));
    localStorage.setItem("users", JSON.stringify(updated));

    setClubs((prev) =>
      prev.map((c) => (c.name === clubName ? { ...c, registered: c.registered + 1 } : c))
    );
    alert(`You joined ${clubName}!`);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center" }}>Explore Clubs & Societies</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {clubs.map((club) => (
          <div key={club.name} style={clubCardStyle}>
            <h3>{club.name}</h3>
            <p>{club.description}</p>
            <p><b>Instructor:</b> {club.instructor}</p>
            <p><b>Registered:</b> {club.registered}</p>
            <button style={btnPrimary} onClick={() => handleRegister(club.name)}>Register</button>
            <button style={btnSecondary} onClick={() => setSelectedClub(club)}>View Details</button>
          </div>
        ))}
      </div>

      {selectedClub && (
        <div style={modalBackdrop} onClick={() => setSelectedClub(null)}>
          <div style={modalBox} onClick={(e) => e.stopPropagation()}>
            <h3>{selectedClub.name}</h3>
            <p>{selectedClub.description}</p>
            <p><b>Instructor:</b> {selectedClub.instructor}</p>
            <p><b>Currently Registered:</b> {selectedClub.registered}</p>
            <button onClick={() => setSelectedClub(null)} style={btnPrimary}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

const clubCardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const btnPrimary = {
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "8px 12px",
  marginRight: "8px",
  cursor: "pointer",
};

const btnSecondary = {
  background: "#e5e7eb",
  border: "none",
  borderRadius: "8px",
  padding: "8px 12px",
  cursor: "pointer",
};

const modalBackdrop = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalBox = {
  background: "white",
  borderRadius: "10px",
  padding: "20px",
  width: "350px",
};
