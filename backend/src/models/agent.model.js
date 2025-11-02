const mongoose = require('mongoose');

const AgentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  apiKey: {
    type: String,
    required: true,
  },
  voice: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

const Agent = mongoose.model('Agent', AgentSchema);

module.exports = Agent;
