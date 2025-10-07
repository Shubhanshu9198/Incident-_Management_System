const asyncHandler = require('express-async-handler');
const Incident = require('../models/Incident');

const generateIncidentId = async () => {
  const year = new Date().getFullYear();
  let incidentId;
  let isUnique = false;

  while (!isUnique) {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    incidentId = `FW${randomNum}${year}`;
    const existingIncident = await Incident.findOne({ incidentId });
    if (!existingIncident) {
      isUnique = true;
    }
  }
  return incidentId;
};

const createIncident = asyncHandler(async (req, res) => {
  const { details, priority } = req.body;

  if (!details || !priority) {
    res.status(400);
    throw new Error('Please add all fields');
  }

  const incidentId = await generateIncidentId();

  const incident = await Incident.create({
    user: req.user.id,
    incidentId,
    reporterName: req.user.name,
    details,
    priority,
    status: 'Open',
  });

  res.status(201).json(incident);
});

const getIncidents = asyncHandler(async (req, res) => {
  const incidents = await Incident.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(incidents);
});

const getIncidentById = asyncHandler(async (req, res) => {
    const incident = await Incident.findById(req.params.id);

    if(!incident) {
        res.status(404);
        throw new Error('Incident not found');
    }

    if(incident.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    res.json(incident);
});

const updateIncident = asyncHandler(async (req, res) => {
  const incident = await Incident.findById(req.params.id);

  if (!incident) {
    res.status(404);
    throw new Error('Incident not found');
  }

  if (incident.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  if (incident.status === 'Closed') {
    res.status(400);
    throw new Error('Cannot edit an incident that is already closed');
  }

  const updatedIncident = await Incident.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(updatedIncident);
});

module.exports = {
  createIncident,
  getIncidents,
  updateIncident,
  getIncidentById
};