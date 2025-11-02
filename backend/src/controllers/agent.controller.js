const Agent = require('../models/agent.model');
const { AccessToken } = require('livekit-server-sdk');

const getAgents = async (req, res) => {
  try {
    const agents = await Agent.find({ user: req.user._id });
    res.json(agents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAgentById = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (agent.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json(agent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createAgent = async (req, res) => {
  const { name, apiKey, voice, prompt } = req.body;

  try {
    const agent = new Agent({
      user: req.user._id,
      name,
      apiKey,
      voice,
      prompt,
    });

    const createdAgent = await agent.save();
    res.status(201).json(createdAgent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateAgent = async (req, res) => {
  const { name, apiKey, voice, prompt } = req.body;

  try {
    const agent = await Agent.findById(req.params.id);

    if (agent.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    agent.name = name || agent.name;
    agent.apiKey = apiKey || agent.apiKey;
    agent.voice = voice || agent.voice;
    agent.prompt = prompt || agent.prompt;

    const updatedAgent = await agent.save();
    res.json(updatedAgent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteAgent = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (agent.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await agent.remove();
    res.json({ message: 'Agent removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const testAgent = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (agent.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
      identity: req.user._id.toString(),
    });
    at.addGrant({ room: agent._id.toString(), roomJoin: true, canPublish: true, canSubscribe: true });

    res.json({ token: at.toJwt() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAgents,
  getAgentById,
  createAgent,
  updateAgent,
  deleteAgent,
  testAgent,
};
