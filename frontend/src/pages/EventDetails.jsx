import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getEvent, deleteEvent } from '../api';

const badgeClass = (status) => {
  switch (status) {
    case 'Upcoming':
      return 'badge badge-upcoming';
    case 'Ongoing':
      return 'badge badge-ongoing';
    case 'Completed':
      return 'badge badge-completed';
    case 'Cancelled':
      return 'badge badge-cancelled';
    default:
      return 'badge';
  }
};

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadEvent = async () => {
    try {
      const { data } = await getEvent(id);
      setEvent(data);
    } catch (error) {
      console.error('Error loading event', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(id);
      navigate('/events');
    } catch (error) {
      console.error('Error deleting event', error);
    }
  };

  if (loading) {
    return <p>Loading event...</p>;
  }

  if (!event) {
    return <p>Event not found.</p>;
  }

  return (
    <div className="card">
      {/* Header + banner */}
      <div className="card-header" style={{ marginBottom: '0.75rem' }}>
        <div>
          <h2 className="card-title">{event.title}</h2>
          <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.2rem' }}>
            {new Date(event.eventDate).toLocaleDateString()} • {event.location}
          </div>
        </div>
        <span className={badgeClass(event.status)}>{event.status}</span>
      </div>

      {event.imageUrl && (
        <div style={{ marginBottom: '0.75rem' }}>
          <img
            src={event.imageUrl}
            alt={event.title}
            style={{
              maxWidth: '100%',
              borderRadius: '0.75rem',
              border: '1px solid #e5e7eb',
            }}
          />
        </div>
      )}

      {/* Description */}
      <p
        style={{
          marginBottom: '0.9rem',
          fontSize: '0.95rem',
          color: '#374151',
        }}
      >
        {event.description}
      </p>

      {/* Info grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '0.75rem',
          fontSize: '0.9rem',
          marginBottom: '0.75rem',
        }}
      >
        <div>
          <strong>Category:</strong> {event.category}
        </div>
        <div>
          <strong>Venue:</strong> {event.venue || '-'}
        </div>
        <div>
          <strong>Time:</strong>{' '}
          {event.startTime || '-'}
          {event.endTime ? ` - ${event.endTime}` : ''}
        </div>
        <div>
          <strong>Capacity:</strong> {event.capacity}
        </div>
        <div>
          <strong>Registered:</strong> {event.registeredCount}
        </div>
        <div>
          <strong>Organizer:</strong> {event.organizer || '-'}
        </div>
        <div>
          <strong>Created At:</strong>{' '}
          {new Date(event.createdAt).toLocaleString()}
        </div>
        <div>
          <strong>Updated At:</strong>{' '}
          {new Date(event.updatedAt).toLocaleString()}
        </div>
      </div>

      {/* Actions */}
      <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem' }}>
        <button
          className="button button-secondary"
          onClick={() => navigate('/events')}
        >
          Back to Events
        </button>
        <button
          className="button button-primary"
          onClick={() => navigate(`/events/${event._id}/edit`)}
        >
          Edit Event
        </button>
        <button
          className="button button-danger"
          onClick={handleDelete}
        >
          Delete Event
        </button>
      </div>
    </div>
  );
};

export default EventDetails;
