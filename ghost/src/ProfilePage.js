import React, { useState } from 'react';
import './ProfilePage.css';

const ProfilePage = () => {
  const [isSpinning, setIsSpinning] = useState(false);

  const handleTitleClick = () => {
    setIsSpinning(true);
    setTimeout(() => setIsSpinning(false), 1000);
  };

  return (
    <div className="profile-container">
      <div className="mist"></div>
      <header className="profile-header">
        <h1
          className={`ghost-title ${isSpinning ? 'spin' : ''}`}
          onClick={handleTitleClick}
        >
          Ghost & Shadows
        </h1>
      </header>
      <main className="profile-content">
        <img
          src="https://via.placeholder.com/150" // Replace with actual profile image URL
          alt="Profile"
          className="profile-picture"
        />
        <h2 className="profile-name">Mystic Wanderer</h2>
        <p className="profile-bio">
          A spectral entity weaving tales of mystery and intrigue. Exploring the
          unseen realms and sharing whispers from the shadows.
        </p>
        <div className="profile-links">
          <a href="https://x.com" className="social-link">
            X Profile
          </a>
          <a href="https://github.com" className="social-link">
            GitHub
          </a>
          <a href="https://linkedin.com" className="social-link">
            LinkedIn
          </a>
        </div>
      </main>
      <footer className="profile-footer">
        <p>&copy; 2025 Ghost & Shadows. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ProfilePage;