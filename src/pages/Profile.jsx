import { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setUser(currentUser);
      setPhoto(currentUser.photo || null);
    }
  }, []);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const imgData = reader.result;
      setPhoto(imgData);

      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      currentUser.photo = imgData;
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const updated = users.map((u) => u.id === currentUser.id ? currentUser : u);
      localStorage.setItem("users", JSON.stringify(updated));
    };
    reader.readAsDataURL(file);
  };

  if (!user) {
    return <h3 style={{ textAlign: "center", marginTop: "100px" }}>Please login to view profile.</h3>;
  }

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>Profile</h2>
      {photo ? (
        <img src={photo} alt="Profile" style={{ width: "120px", height: "120px", borderRadius: "50%", margin: "15px", objectFit: "cover" }} />
      ) : (
        <div
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            backgroundColor: "#eee",
            display: "inline-flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#888",
            fontSize: "14px",
          }}
        >
          No Photo
        </div>
      )}
      <div style={{ margin: "15px" }}>
        <input type="file" accept="image/*" onChange={handleUpload} />
      </div>
      <p><strong>Student ID:</strong> {user.id}</p>
      <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Registered Clubs:</strong> {user.clubs?.join(", ") || "None"}</p>
    </div>
  );
}
