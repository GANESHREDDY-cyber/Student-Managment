import "./ClubCard.css";

export default function ClubCard({ club, onRegister }) {
  return (
    <div className="club-card">
      <h3>{club.name}</h3>
      <p>{club.description}</p>
      <p><strong>Instructor:</strong> {club.instructor}</p>
      <p><strong>Registered:</strong> {club.registered}</p>
      <button onClick={() => onRegister(club.name)}>Register to Club</button>
    </div>
  );
}
