import React from 'react';

const statusClass = (status) => {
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

const EventCard = ({ event, onView, onEdit, onDelete }) => {
  const {
    title,
    description,
    category,
    location,
    venue,
    eventDate,
    startTime,
    endTime,
    status,
    capacity,
    registeredCount,
    imageUrl,
  } = event;

  const dateLabel = eventDate
    ? new Date(eventDate).toLocaleDateString()
    : 'No date';

  const timeLabel =
    startTime && endTime
      ? `${startTime} – ${endTime}`
      : startTime
      ? startTime
      : '';

  const filledPercent =
    capacity && capacity > 0
      ? Math.min(100, Math.round((registeredCount / capacity) * 100))
      : null;

  return (
    <div
      className="card"
      style={{
        padding: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '230px',
      }}
    >
      {/* Top image / banner */}
      <div style={{ position: 'relative', height: '120px', overflow: 'hidden' }}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background:
                'linear-gradient(135deg, #2563eb, #7c3aed, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 600,
              fontSize: '1rem',
              letterSpacing: '0.03em',
            }}
          >
            {category || 'Event'}
          </div>
        )}

        <span
          className={statusClass(status)}
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            fontWeight: 500,
          }}
        >
          {status}
        </span>

        <div
          style={{
            position: 'absolute',
            left: '10px',
            bottom: '8px',
            backgroundColor: 'rgba(15,23,42,0.8)',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '999px',
            fontSize: '0.75rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span>{dateLabel}</span>
          {timeLabel && (
            <>
              <span>•</span>
              <span>{timeLabel}</span>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '0.75rem 0.85rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '0.5rem',
            marginBottom: '0.35rem',
          }}
        >
          <h3
            className="card-title"
            style={{
              fontSize: '1rem',
              lineHeight: 1.3,
              flex: 1,
            }}
            title={title}
          >
            {title}
          </h3>
        </div>

        <div
          style={{
            fontSize: '0.8rem',
            color: '#6b7280',
            marginBottom: '0.5rem',
          }}
        >
          <span style={{ fontWeight: 500 }}>{location}</span>
          {venue ? <> • {venue}</> : null}
        </div>

        <p
          style={{
            fontSize: '0.85rem',
            color: '#4b5563',
            marginBottom: '0.5rem',
          }}
        >
          {description && description.length > 110
            ? description.slice(0, 110) + '…'
            : description || 'No description provided.'}
        </p>

        {/* Capacity / Registration progress */}
        {capacity > 0 && (
          <div style={{ marginBottom: '0.4rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.2rem',
              }}
            >
              <span>Registrations</span>
              <span>
                {registeredCount}/{capacity}
                {filledPercent !== null ? ` • ${filledPercent}%` : ''}
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '999px',
                backgroundColor: '#e5e7eb',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${filledPercent || 0}%`,
                  height: '100%',
                  background:
                    filledPercent >= 90
                      ? '#dc2626'
                      : filledPercent >= 60
                      ? '#f97316'
                      : '#22c55e',
                  transition: 'width 0.25s ease',
                }}
              />
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              padding: '2px 8px',
              borderRadius: '999px',
              backgroundColor: '#eff6ff',
              color: '#1d4ed8',
              fontWeight: 500,
            }}
          >
            {category}
          </span>

          <div>
            <button
              className="button button-secondary"
              onClick={onView}
              style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
            >
              View
            </button>
            <button
              className="button button-primary"
              onClick={onEdit}
              style={{
                fontSize: '0.8rem',
                padding: '0.3rem 0.6rem',
                marginLeft: '0.35rem',
              }}
            >
              Edit
            </button>
            {onDelete && (
              <button
                className="button button-danger"
                onClick={onDelete}
                style={{
                  fontSize: '0.8rem',
                  padding: '0.3rem 0.6rem',
                  marginLeft: '0.35rem',
                }}
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
