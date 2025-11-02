import React from 'react';

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-white shadow-md">
        <div className="p-4">
          <h1 className="text-2xl font-bold">LiveKit Dashboard</h1>
        </div>
        <nav className="mt-4">
          <a href="/" className="block p-2 text-gray-600 hover:bg-gray-200">Dashboard</a>
          <a href="/create" className="block p-2 text-gray-600 hover:bg-gray-200">Create Agent</a>
          <a href="/settings" className="block p-2 text-gray-600 hover:bg-gray-200">Settings</a>
        </nav>
      </div>
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
