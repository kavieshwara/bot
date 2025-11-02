import React, { useEffect, useState } from 'react';
import { Room, RoomEvent } from 'livekit-client';
import agentService from '../services/agent.service';

interface TestAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  agentId: string;
}

const TestAgentModal: React.FC<TestAgentModalProps> = ({ isOpen, onClose, agentId }) => {
  const [room, setRoom] = useState<Room | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const connectToLiveKit = async () => {
      try {
        const response = await agentService.testAgent(agentId);
        const token = response.data.token;

        const room = new Room();
        setRoom(room);

        await room.connect(process.env.VITE_LIVEKIT_SERVER_URL, token);
        setIsConnected(true);

        room.on(RoomEvent.Disconnected, () => {
          setIsConnected(false);
          setRoom(null);
        });
      } catch (err) {
        console.error('Failed to connect to LiveKit:', err);
      }
    };

    connectToLiveKit();

    return () => {
      room?.disconnect();
    };
  }, [isOpen, agentId, room]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="p-8 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold">Test Agent</h2>
        <p>Agent ID: {agentId}</p>
        <div className="mt-4">
          <p>Connection Status: {isConnected ? 'Connected' : 'Disconnected'}</p>
        </div>
        <button
          onClick={onClose}
          className="px-4 py-2 mt-4 font-bold text-white bg-red-500 rounded hover:bg-red-700"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default TestAgentModal;
