import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to <span className="highlight">KL CAMPUS CONNECT</span></h1>
      <h3>🎓 Student Activity Platform — Where Learning Meets Passion! 🌈</h3>

      <div className="home-buttons">
        <Link to="/dashboard" className="btn btn-purple">Dashboard</Link>
        <Link to="/clubs" className="btn btn-blue">Clubs</Link>
        <Link to="/profile" className="btn btn-green">Profile</Link>
        <Link to="/remarks" className="btn btn-orange">Remarks</Link>
        <Link to="/reference" className="btn btn-pink">Reference</Link>
      </div>

      <div className="home-details">
        <h2>✨ Discover What You Can Do Here!</h2>
        <ul>
          <li>🔍 <strong>Discover Clubs & Societies:</strong> From sports 🏀 to music 🎵, coding 💻 to community service ❤️ — find your perfect fit!</li>
          <li>📅 <strong>Join & Manage Events:</strong> Register for upcoming workshops, fests, and competitions in just a few clicks.</li>
          <li>🏆 <strong>Track Your Growth:</strong> Earn badges, view achievements, and build your student portfolio to shine in every dimension.</li>
          <li>💬 <strong>Stay Connected:</strong> Get real-time updates, announcements, and messages from your favorite clubs and organizers.</li>
          <li>🤝 <strong>Collaborate & Lead:</strong> Create your own club, manage memberships, and inspire others to join your vision.</li>
        </ul>

        <div className="home-footer">
          <h3>🌟 Why Choose KL CAMPUS CONNECT?</h3>
          <p>
            Because we believe every student deserves the chance to explore their passions, develop leadership skills, and make lifelong memories. 🎯
          </p>
          <p><strong>Join. Engage. Excel. 💫</strong></p>
          <p>Let’s make your campus life unforgettable with KL CAMPUS CONNECT! 🎉</p>
        </div>
      </div>
    </div>
  );
}
