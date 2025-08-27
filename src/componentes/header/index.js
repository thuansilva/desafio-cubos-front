import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";
import { AuthContext } from "../../Context/AuthProvider";

const LogoIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="32" height="32" rx="8" fill="white" />
    <rect x="6" y="6" width="20" height="20" rx="4" fill="#1f2937" />
  </svg>
);

const SunIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
);

export default function Header() {
  const { logout } = useContext(AuthContext); // pega a função de logout
  // const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // remove token do contexto e localStorage
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo-container">
          <LogoIcon />
          <span className="header-logo-text">CUBOS Movies</span>
        </div>

        <div className="header-actions-container">
          <button className="header-theme-button">
            <SunIcon className="header-sun-icon" />
          </button>
          <button className="header-logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
