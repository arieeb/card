import React from 'react';
import './Profile.css';

function Profile() {
  return (
    <div className="profile">
      <div className="profile-header">
        <img
          src="/img/1000176387 (1).jpg"
          alt="Profile"
          className="profile-img"
        />
        <h2 className="name">Md Arieeb Ali</h2>
      </div>
      <p className="role">Computer Science Student · DevOps Enthusiast</p>

      <div className="info">
        <div className="two-col">
          <div className="col">
            <span className="label">🎓 E D U C A T I O N</span>
            <span className="value">B.Tech Computer Science</span>
          </div>

          <div className="col">
            <span className="label">🏫 U N I V E R S I T Y</span>
            <span className="value">Techno India University</span>
          </div>
        </div>

        <div className="two-col">
          <div className="col">
            <span className="label">📍 L O C A T I O N</span>
            <span className="value">Kolkata, West Bengal</span>
          </div>

          <div className="col">
            <span className="label">📧 E M A I L</span>
            <span className="value">arieeb@gmail.com</span>
          </div>
        </div>

        <p>
          <span className="label">📞 P H O N E</span>

          <span className="value"> +91 90000000000</span>
        </p>
      </div>
    </div>
  );
}

export default Profile;
