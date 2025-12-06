import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEvents, deleteEvent } from '../api';
import EventCard from '../components/EventCard';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const loadEvents = async () => {
    try {
      setLoading(true);
      const { data } = await getEvents({
        search: search || undefined,
        category: category || undefined,
        status: status || undefined,
      });
      setEvents(data);
    } catch (error) {
      console.error('Error loading events', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(id);
      loadEvents();
    } catch (error) {
      console.error('Error deleting event', error);
    }
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    loadEvents();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Header + button */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Events</h2>
            <p
              style={{
                fontSize: '0.85rem',
                color: '#6b7280',
                marginTop: '0.25rem',
              }}
            >
              Search, filter and manage all your events.
            </p>
          </div>
          <button
            className="button button-primary"
            onClick={() => navigate('/events/new')}
          >
            + Add Event
          </button>
        </div>

        {/* Filters */}
        <form
          onSubmit={handleFilterSubmit}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.75rem',
            marginTop: '0.5rem',
            marginBottom: '0.75rem',
          }}
        >
          <div>
            <label className="label">Search</label>
            <input
              className="input"
              placeholder="Title or location"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Category</label>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All</option>
              <option value="Conference">Conference</option>
              <option value="Workshop">Workshop</option>
              <option value="Seminar">Seminar</option>
              <option value="Meetup">Meetup</option>
              <option value="Concert">Concert</option>
            </select>
          </div>
          <div>
            <label className="label">Status</label>
            <select
              className="select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <div style={{ alignSelf: 'flex-end', display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="button button-secondary">
              Apply
            </button>
            <button
              type="button"
              className="button"
              style={{ backgroundColor: '#f3f4f6' }}
              onClick={() => {
                setSearch('');
                setCategory('');
                setStatus('');
                loadEvents();
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Card grid */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Events (Card View)</h3>
          <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
            {events.length} event(s) found
          </span>
        </div>

        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p>No events found. Try changing filters or create a new event.</p>
        ) : (
          <div className="grid">
            {events.map((event) => (
              <EventCard
                key={event._id}
                event={event}
                onView={() => navigate(`/events/${event._id}`)}
                onEdit={() => navigate(`/events/${event._id}/edit`)}
                onDelete={() => handleDelete(event._id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Table view */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Events (Table View)</h3>
        </div>
        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p>No events found.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Date & Time</th>
                  <th>Location</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th style={{ minWidth: '160px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event._id}>
                    <td>{event.title}</td>
                    <td>
                      {new Date(event.eventDate).toLocaleDateString()}{' '}
                      {event.startTime && `• ${event.startTime}`}
                    </td>
                    <td>{event.location}</td>
                    <td>{event.category}</td>
                    <td>{event.status}</td>
                    <td>
                      <button
                        className="button button-secondary"
                        onClick={() => navigate(`/events/${event._id}`)}
                      >
                        View
                      </button>
                      <button
                        className="button button-primary"
                        onClick={() => navigate(`/events/${event._id}/edit`)}
                        style={{ marginLeft: '0.3rem' }}
                      >
                        Edit
                      </button>
                      <button
                        className="button button-danger"
                        onClick={() => handleDelete(event._id)}
                        style={{ marginLeft: '0.3rem' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;
