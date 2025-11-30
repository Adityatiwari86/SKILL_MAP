import React from 'react';

const mockUsers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', topSkill: 'Data Analysis' },
  { id: 2, name: 'Bob Williams', email: 'bob@example.com', topSkill: 'Python' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', topSkill: 'Project Management' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', topSkill: 'SQL' },
];

const Users: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-24px shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Users</h1>
        <button className="bg-orange-accent text-white font-semibold py-2 px-4 rounded-lg hover:bg-opacity-90">
          Add User
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Top Skill</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map(user => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-800">{user.name}</td>
                <td className="p-4 text-gray-600">{user.email}</td>
                <td className="p-4 text-gray-600">{user.topSkill}</td>
                <td className="p-4">
                  <button className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
