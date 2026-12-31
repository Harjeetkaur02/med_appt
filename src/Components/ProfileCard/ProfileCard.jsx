import React from "react";
import "./ProfileCard.css";

const ProfileCard = () => {
  const name = sessionStorage.getItem("name") || "-";
  const email = sessionStorage.getItem("email") || "-";
  const phone = sessionStorage.getItem("phone") || "-";

  return (
    <div className="profile-container">
      <div className="profile-details">
        <h1>Welcome, {name}</h1>
        <p><b>Email:</b> {email}</p>
        <p><b>Phone:</b> {phone}</p>
      </div>
    </div>
  );
};

export default ProfileCard;