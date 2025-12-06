import React, { useEffect, useState } from 'react';
import { getEvents } from '../api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await getEvents();
        setEvents(data);
      } catch (error) {
        console.error('Error loading events', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const total = events.length;
  const upcoming = events.filter((e) => e.status === 'Upcoming').length;
  const ongoing = events.filter((e) => e.status === 'Ongoing').length;
  const completed = events.filter((e) => e.status === 'Completed').length;
  const cancelled = events.filter((e) => e.status === 'Cancelled').length;

  const groupedByDate = events.reduce((acc, e) => {
    const dateKey = new Date(e.eventDate).toDateString();
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(e);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedByDate).sort(
    (a, b) => new Date(a) - new Date(b)
  );

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Top heading + CTA */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Dashboard</h2>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.25rem' }}>
              Quick overview of your events, statuses and schedule.
            </p>
          </div>
          <button
            className="button button-primary"
            onClick={() => navigate('/events/new')}
          >
            + Create Event
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        }}
      >
        <div
          className="card"
          style={{
            background:
              'radial-gradient(circle at 0% 0%, #1d4ed8, #1e293b)',
            color: 'white',
          }}
        >
          <div className="card-title">Total Events</div>
          <p style={{ fontSize: '2rem', marginTop: '0.3rem' }}>{total}</p>
          <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>
            All events you are managing.
          </p>
        </div>

        <div className="card">
          <div className="card-title">Upcoming</div>
          <p style={{ fontSize: '1.6rem', marginTop: '0.3rem', color: '#1d4ed8' }}>
            {upcoming}
          </p>
          <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
            Events scheduled in the future.
          </p>
        </div>

        <div className="card">
          <div className="card-title">Ongoing</div>
          <p style={{ fontSize: '1.6rem', marginTop: '0.3rem', color: '#15803d' }}>
            {ongoing}
          </p>
          <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
            Currently active events.
          </p>
        </div>

        <div className="card">
          <div className="card-title">Completed</div>
          <p style={{ fontSize: '1.6rem', marginTop: '0.3rem', color: '#374151' }}>
            {completed}
          </p>
          <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
            Past events already finished.
          </p>
        </div>

        <div className="card">
          <div className="card-title">Cancelled</div>
          <p style={{ fontSize: '1.6rem', marginTop: '0.3rem', color: '#b91c1c' }}>
            {cancelled}
          </p>
          <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
            Events that were cancelled.
          </p>
        </div>
      </div>

      {/* Simple timeline calendar */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Schedule Timeline</h3>
          <button
            className="button button-secondary"
            onClick={() => navigate('/events')}
          >
            View all events
          </button>
        </div>

        {events.length === 0 ? (
          <p>No events yet. Create your first event from the button above.</p>
        ) : (
          <div
            style={{
              marginTop: '0.25rem',
              maxHeight: '360px',
              overflowY: 'auto',
              paddingRight: '0.25rem',
            }}
          >
            {sortedDates.map((date) => (
              <div
                key={date}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '110px 1fr',
                  gap: '0.75rem',
                  alignItems: 'flex-start',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid #e5e7eb',
                }}
              >
                <div
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: '#111827',
                  }}
                >
                  {date}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {groupedByDate[date].map((e) => (
                    <div
                      key={e._id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        fontSize: '0.85rem',
                        backgroundColor: '#f9fafb',
                        borderRadius: '0.4rem',
                        padding: '0.35rem 0.55rem',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontWeight: 500,
                            color: '#111827',
                          }}
                        >
                          {e.title}
                        </div>
                        <div style={{ color: '#6b7280', fontSize: '0.8rem' }}>
                          {e.location} •{' '}
                          {e.startTime ? e.startTime : 'Time TBA'}
                        </div>
                      </div>
                      <span
                        style={{
                          alignSelf: 'center',
                          fontSize: '0.75rem',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          backgroundColor: '#eff6ff',
                          color: '#1d4ed8',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {e.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
