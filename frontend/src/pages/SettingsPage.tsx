import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const SettingsPage: React.FC = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold">Settings</h1>
      <div className="mt-8">
        <p>Settings form will be displayed here.</p>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
