import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import EventList from './pages/EventList';
import EventForm from './pages/EventForm';
import EventDetails from './pages/EventDetails';

const App = () => {
  return (
    <div
      className="app-container"
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top, #0f172a 0, #020617 30%, #020617 60%, #020617 100%)',
        color: '#e5e7eb',
      }}
    >
      {/* Top navigation */}
      <Navbar />

      {/* Main content area */}
      <main
        className="main-content"
        style={{
          maxWidth: '1100px',
          margin: '1.25rem auto 2rem',
          padding: '0 1rem 1rem',
        }}
      >
        {/* Glass / card container effect */}
        <div
          style={{
            borderRadius: '1rem',
            padding: '1rem',
            background:
              'linear-gradient(145deg, rgba(15,23,42,0.9), rgba(15,23,42,0.85))',
            boxShadow:
              '0 18px 40px rgba(15,23,42,0.7), 0 0 0 1px rgba(148,163,184,0.15)',
          }}
        >
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/events" element={<EventList />} />
            <Route path="/events/new" element={<EventForm />} />
            <Route path="/events/:id/edit" element={<EventForm />} />
            <Route path="/events/:id" element={<EventDetails />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer
          style={{
            marginTop: '1.5rem',
            fontSize: '0.8rem',
            textAlign: 'center',
            color: '#9ca3af',
          }}
        >
          <span style={{ opacity: 0.85 }}>
            Event Management System • Built with React & Node.js
          </span>
        </footer>
      </main>
    </div>
  );
};

export default App;
