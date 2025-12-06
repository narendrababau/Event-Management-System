import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'nav-link-active' : ''}`;

  return (
    <header
      className="navbar"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 20,
        boxShadow: '0 2px 8px rgba(15,23,42,0.25)',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0.35rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          width: '100%',
        }}
      >
        {/* Left: Logo + title */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
          }}
          onClick={() => navigate('/dashboard')}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '0.9rem',
              background:
                'radial-gradient(circle at 0% 0%, #38bdf8, #6366f1, #f97316)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              fontWeight: 700,
            }}
          >
            EM
          </div>
          <div>
            <div
              style={{
                fontSize: '1.05rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
              }}
            >
              Event Manager
            </div>
            <div
              style={{
                fontSize: '0.75rem',
                color: '#9ca3af',
              }}
            >
              Create • Manage • Track
            </div>
          </div>
        </div>

        {/* Desktop links */}
        <nav
          className="navbar-links"
          style={{
            display: 'none',
          }}
        >
          {/* hidden by default, we handle in media query below */}
        </nav>

        {/* Right side: desktop links + button */}
        <div
          className="navbar-right-desktop"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/events" className={linkClass}>
            Events
          </NavLink>
          <button
            className="button button-primary"
            style={{ fontSize: '0.8rem', padding: '0.35rem 0.8rem' }}
            onClick={() => navigate('/events/new')}
          >
            + New Event
          </button>
        </div>

        {/* Mobile: hamburger */}
        <button
          className="button button-secondary"
          onClick={() => setOpen((prev) => !prev)}
          style={{
            padding: '0.25rem 0.55rem',
            fontSize: '0.9rem',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          style={{
            backgroundColor: '#111827',
            borderTop: '1px solid #374151',
          }}
        >
          <div
            style={{
              maxWidth: '1100px',
              margin: '0 auto',
              padding: '0.4rem 1rem 0.6rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem',
            }}
          >
            <NavLink
              to="/dashboard"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/events"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Events
            </NavLink>
            <button
              className="button button-primary"
              style={{
                fontSize: '0.8rem',
                padding: '0.35rem 0.8rem',
                width: '100%',
                marginTop: '0.25rem',
              }}
              onClick={() => {
                setOpen(false);
                navigate('/events/new');
              }}
            >
              + Create Event
            </button>
          </div>
        </div>
      )}

      {/* Inline styles for nav-link classes using plain CSS-in-JS to avoid touching index.css too much */}
      <style>
        {`
          .nav-link {
            color: #cbd5f5;
            text-decoration: none;
            font-size: 0.9rem;
            padding: 0.25rem 0.5rem;
            border-radius: 999px;
            transition: background-color 0.15s ease, color 0.15s ease;
          }

          .nav-link:hover {
            color: #ffffff;
            background-color: rgba(148, 163, 184, 0.25);
          }

          .nav-link-active {
            color: #ffffff;
            background-color: rgba(59, 130, 246, 0.9);
          }

          @media (min-width: 768px) {
            .navbar-right-desktop {
              display: flex !important;
            }
            .navbar button.button.button-secondary {
              display: none !important;
            }
          }
        `}
      </style>
    </header>
  );
};

export default Navbar;
