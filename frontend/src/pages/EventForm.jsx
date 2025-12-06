import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createEvent, getEvent, updateEvent } from '../api';

const defaultValues = {
  title: '',
  description: '',
  category: 'Conference',
  location: '',
  venue: '',
  eventDate: '',
  startTime: '',
  endTime: '',
  capacity: 0,
  organizer: '',
  status: 'Upcoming',
  imageUrl: '',
};

const EventForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [values, setValues] = useState(defaultValues);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      if (!isEdit) return;
      try {
        setLoading(true);
        const { data } = await getEvent(id);
        setValues({
          ...defaultValues,
          ...data,
          eventDate: data.eventDate
            ? new Date(data.eventDate).toISOString().slice(0, 10)
            : '',
        });
      } catch (error) {
        console.error('Error loading event', error);
      } finally {
        setLoading(false);
      }
    };
    loadEvent();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: name === 'capacity' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (isEdit) {
        await updateEvent(id, values);
      } else {
        await createEvent(values);
      }
      navigate('/events');
    } catch (error) {
      console.error('Error saving event', error);
      alert('Something went wrong while saving the event.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            {isEdit ? 'Edit Event' : 'Create New Event'}
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Fill in the details below to {isEdit ? 'update' : 'create'} an event.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid" style={{ gridTemplateColumns: '1.3fr 1.2fr' }}>
          {/* Left column */}
          <div>
            <label className="label">Title *</label>
            <input
              className="input"
              name="title"
              value={values.title}
              onChange={handleChange}
              required
              placeholder="e.g., Tech Innovations Conference 2025"
            />

            <label className="label">Description *</label>
            <textarea
              className="textarea"
              name="description"
              value={values.description}
              onChange={handleChange}
              rows={5}
              required
              placeholder="Short description about the event..."
            />

            <label className="label">Category *</label>
            <select
              className="select"
              name="category"
              value={values.category}
              onChange={handleChange}
              required
            >
              <option value="Conference">Conference</option>
              <option value="Workshop">Workshop</option>
              <option value="Seminar">Seminar</option>
              <option value="Meetup">Meetup</option>
              <option value="Concert">Concert</option>
            </select>

            <label className="label">Status *</label>
            <select
              className="select"
              name="status"
              value={values.status}
              onChange={handleChange}
              required
            >
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Right column */}
          <div>
            <label className="label">Location *</label>
            <input
              className="input"
              name="location"
              value={values.location}
              onChange={handleChange}
              required
              placeholder="City / Place"
            />

            <label className="label">Venue</label>
            <input
              className="input"
              name="venue"
              value={values.venue}
              onChange={handleChange}
              placeholder="Hall / Building name"
            />

            <label className="label">Event Date *</label>
            <input
              className="input"
              type="date"
              name="eventDate"
              value={values.eventDate}
              onChange={handleChange}
              required
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.5rem',
              }}
            >
              <div>
                <label className="label">Start Time</label>
                <input
                  className="input"
                  type="time"
                  name="startTime"
                  value={values.startTime}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="label">End Time</label>
                <input
                  className="input"
                  type="time"
                  name="endTime"
                  value={values.endTime}
                  onChange={handleChange}
                />
              </div>
            </div>

            <label className="label">Capacity</label>
            <input
              className="input"
              type="number"
              name="capacity"
              value={values.capacity}
              onChange={handleChange}
              min="0"
            />

            <label className="label">Organizer</label>
            <input
              className="input"
              name="organizer"
              value={values.organizer}
              onChange={handleChange}
              placeholder="Organizer name"
            />

            <label className="label">Image URL</label>
            <input
              className="input"
              name="imageUrl"
              value={values.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/banner.jpg"
            />
          </div>
        </div>

        <div style={{ marginTop: '0.9rem', display: 'flex', gap: '0.5rem' }}>
          <button
            type="submit"
            className="button button-primary"
            disabled={loading}
          >
            {loading
              ? 'Saving...'
              : isEdit
              ? 'Update Event'
              : 'Create Event'}
          </button>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => navigate('/events')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;
