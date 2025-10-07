const express = require('express');
const router = express.Router();
const {
  createIncident,
  getIncidents,
  updateIncident,
  getIncidentById
} = require('../controllers/incidentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getIncidents).post(protect, createIncident);
router.route('/:id').put(protect, updateIncident).get(protect, getIncidentById);

module.exports = router;