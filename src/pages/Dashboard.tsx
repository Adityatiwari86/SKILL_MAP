import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const authContext = useContext(AuthContext);
  const userName = authContext?.user?.name || 'User';

  return (
    <div>
      <div className="bg-white p-8 rounded-24px shadow-sm">
        <h1 className="text-3xl font-bold text-gray-800">Welcome back, {userName}!</h1>
        <p className="text-gray-500 mt-2">Here's a snapshot of your team's skill landscape.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-24px shadow-sm">
          <h3 className="font-semibold text-gray-700">Top Skills</h3>
          <p className="text-2xl font-bold mt-2">Data Analysis</p>
        </div>
        <div className="bg-white p-6 rounded-24px shadow-sm">
          <h3 className="font-semibold text-gray-700">Skills to Develop</h3>
          <p className="text-2xl font-bold mt-2">Machine Learning</p>
        </div>
        <div className="bg-white p-6 rounded-24px shadow-sm">
          <h3 className="font-semibold text-gray-700">Active Learners</h3>
          <p className="text-2xl font-bold mt-2">12</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
