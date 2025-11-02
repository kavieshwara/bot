import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/DashboardLayout';
import TestAgentModal from '../components/TestAgentModal';
import agentService from '../services/agent.service';

interface Agent {
  _id: string;
  name: string;
  voice: string;
  apiKey: string;
}

const DashboardPage: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const response = await agentService.getAgents();
      setAgents(response.data);
    } catch (err) {
      toast.error('Failed to fetch agents.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this agent?')) {
      try {
        await agentService.deleteAgent(id);
        toast.success('Agent deleted successfully!');
        fetchAgents();
      } catch (err) {
        toast.error('Failed to delete agent.');
      }
    }
  };

  const openModal = (id: string) => {
    setSelectedAgent(id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedAgent(null);
    setIsModalOpen(false);
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold">Agents</h1>
      {loading && <p>Loading agents...</p>}
      <div className="mt-8">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2">Name</th>
              <th className="py-2">Voice</th>
              <th className="py-2">API Key</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {agents.map((agent) => (
              <tr key={agent._id}>
                <td className="px-4 py-2 border">{agent.name}</td>
                <td className="px-4 py-2 border">{agent.voice}</td>
                <td className="px-4 py-2 border">{'*'.repeat(agent.apiKey.length)}</td>
                <td className="px-4 py-2 border">
                  <button
                    onClick={() => openModal(agent._id)}
                    className="px-2 py-1 mr-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700"
                  >
                    Test
                  </button>
                  <Link
                    to={`/edit/${agent._id}`}
                    className="px-2 py-1 mr-2 font-bold text-white bg-green-500 rounded hover:bg-green-700"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(agent._id)}
                    className="px-2 py-1 font-bold text-white bg-red-500 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedAgent && (
        <TestAgentModal
          isOpen={isModalOpen}
          onClose={closeModal}
          agentId={selectedAgent}
        />
      )}
    </DashboardLayout>
  );
};

export default DashboardPage;
