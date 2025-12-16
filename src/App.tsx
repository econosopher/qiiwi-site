import { NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import qiiwiLogo from './assets/qiiwi-logo-full.jpeg';
import qiiwiIcon from './assets/qiiwi-icon.jpeg';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/games', label: 'Games' },
  { to: '/investor-relations', label: 'Investor Relations' },
  { to: '/vision-strategy', label: 'Vision & Strategy' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/contact', label: 'Contact Us' },
];

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img src={qiiwiLogo} alt="Qiiwi Games" className="brand-logo" />
        </div>

        <nav className="nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link--active' : 'nav-link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-body">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<PlaceholderPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <img src={qiiwiIcon} alt="Qiiwi Games" className="footer-logo" />
        </div>
        <div className="footer-links">
          <a href="https://www.facebook.com/QiiwiGames" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.linkedin.com/company/qiiwi-games" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} Qiiwi Games AB. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function PlaceholderPage() {
  return (
    <div className="placeholder-page">
      <h1>Coming Soon</h1>
      <p>This page is under construction. Please check back later.</p>
      <NavLink to="/" className="btn-primary">Back to Home</NavLink>
    </div>
  );
}

export default App;
