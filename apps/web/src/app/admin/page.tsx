import React from 'react';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '1,234', color: 'bg-blue-500' },
    { label: 'Active Biodatas', value: '856', color: 'bg-green-500' },
    { label: 'Revenue', value: '$12,450', color: 'bg-purple-500' },
    { label: 'Pending Reports', value: '12', color: 'bg-red-500' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Analytics Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            <div className={`h-1 w-full mt-4 rounded-full ${stat.color}`} />
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border h-80 flex items-center justify-center">
          <p className="text-gray-400">Revenue Growth Chart Placeholder</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border h-80 flex items-center justify-center">
          <p className="text-gray-400">User Activity Chart Placeholder</p>
        </div>
      </div>
    </div>
  );
}
