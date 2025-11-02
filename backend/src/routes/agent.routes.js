const express = require('express');
const {
  getAgents,
  createAgent,
  updateAgent,
  deleteAgent,
  testAgent,
  getAgentById,
} = require('../controllers/agent.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.route('/').get(protect, getAgents).post(protect, createAgent);
router
  .route('/:id')
  .get(protect, getAgentById)
  .put(protect, updateAgent)
  .delete(protect, deleteAgent);
router.post('/:id/test', protect, testAgent);

module.exports = router;
