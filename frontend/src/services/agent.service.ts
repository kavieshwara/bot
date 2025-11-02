import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:5000/api/agents';

const getAgents = () => {
  return axios.get(API_URL, { headers: authHeader() });
};

const getAgent = (id: string) => {
  return axios.get(`${API_URL}/${id}`, { headers: authHeader() });
};

const createAgent = (name: string, apiKey: string, voice: string, prompt: string) => {
  return axios.post(API_URL, { name, apiKey, voice, prompt }, { headers: authHeader() });
};

const updateAgent = (id: string, name: string, apiKey: string, voice: string, prompt: string) => {
  return axios.put(`${API_URL}/${id}`, { name, apiKey, voice, prompt }, { headers: authHeader() });
};

const deleteAgent = (id: string) => {
  return axios.delete(`${API_URL}/${id}`, { headers: authHeader() });
};

const testAgent = (id: string) => {
  return axios.post(`${API_URL}/${id}/test`, {}, { headers: authHeader() });
};

const agentService = {
  getAgents,
  getAgent,
  createAgent,
  updateAgent,
  deleteAgent,
  testAgent,
};

export default agentService;
