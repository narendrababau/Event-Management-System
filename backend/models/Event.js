const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ['Conference', 'Workshop', 'Seminar', 'Meetup', 'Concert'],
      required: true
    },
    location: {
      type: String,
      required: true
    },
    venue: {
      type: String
    },
    eventDate: {
      type: Date,
      required: true
    },
    startTime: {
      type: String
    },
    endTime: {
      type: String
    },
    capacity: {
      type: Number,
      default: 0
    },
    registeredCount: {
      type: Number,
      default: 0
    },
    organizer: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
      default: 'Upcoming'
    },
    imageUrl: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Event', eventSchema);
