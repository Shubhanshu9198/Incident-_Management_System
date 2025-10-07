const mongoose = require('mongoose');

const incidentSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    incidentId: {
      type: String,
      required: true,
      unique: true,
    },
    reporterName: {
      type: String,
      required: true,
    },
    details: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      required: true,
      enum: ['High', 'Medium', 'Low'],
    },
    status: {
      type: String,
      required: true,
      enum: ['Open', 'In Progress', 'Closed'],
      default: 'Open',
    },
    reportedDateTime: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Incident = mongoose.model('Incident', incidentSchema);
module.exports = Incident;