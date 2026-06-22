nimport React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__container">
        <div className="navbar__logo">InternsMS</div>
        <nav className="navbar__nav">
          <a href="#home" className="navbar__link">Home</a>
          <a href="#students" className="navbar__link">Students</a>
        </nav>
      </div>

      <div className="navbar__hero">
        <h1 className="navbar__welcome">Welcome to the Interns Management System</h1>
        <p className="navbar__desc">A simple platform to manage intern onboarding, tasks, progress tracking, and evaluations.</p>
      </div>
    </header>
  )
}

export default Navbar;
