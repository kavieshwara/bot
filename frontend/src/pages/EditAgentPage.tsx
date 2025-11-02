import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/DashboardLayout';
import agentService from '../services/agent.service';

const EditAgentPage: React.FC = () => {
  const [name, setName] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [voice, setVoice] = useState('Male 1');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchAgent = async () => {
      try {
        const response = await agentService.getAgent(id);
        const { name, apiKey, voice, prompt } = response.data;
        setName(name);
        setApiKey(apiKey);
        setVoice(voice);
        setPrompt(prompt);
      } catch (err) {
        toast.error('Failed to fetch agent details.');
      }
    };

    fetchAgent();
  }, [id]);

  const handleUpdateAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await agentService.updateAgent(id, name, apiKey, voice, prompt);
      toast.success('Agent updated successfully!');
      navigate('/');
    } catch (err) {
      toast.error('Failed to update agent.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold">Edit Agent</h1>
      <div className="mt-8">
        <form onSubmit={handleUpdateAgent} className="w-full max-w-lg">
          <div className="mb-4">
            <label className="block mb-2 text-sm font-bold text-gray-700">Agent Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-sm font-bold text-gray-700">API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-sm font-bold text-gray-700">Voice</label>
            <select
              value={voice}
              onChange={(e) => setVoice(e.target.value)}
              className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
            >
              <option>Male 1</option>
              <option>Female 2</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block mb-2 text-sm font-bold text-gray-700">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-32 px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700 focus:outline-none focus:shadow-outline"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update Agent'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default EditAgentPage;
