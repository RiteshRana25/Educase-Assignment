import React from "react";
import "./Profile.css";
const Profile = () => {
  return (
    <div className="profile-container">
      <div className="profile-setting">
        <p className="profile-setting-text">Account Settings</p>
      </div>
      <img src="./Ellipse 114.png" className="profile-picture"></img>
      <img src="./group 1585.svg" className="profile-pic-svg"></img>
      <p className="profile-name">Marry Doe</p>
      <p className="profile-email">Marry@Gmail.com</p>
      <p className="profile-text">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
      <div class="dotted-line"></div>
    </div>
  );
};

export default Profile;
