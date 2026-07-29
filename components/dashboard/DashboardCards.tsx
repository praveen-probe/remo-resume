import React from 'react';

const stats = [
  { id: 1, label: 'Resumes', value: 2 },
  { id: 2, label: 'Saved Jobs', value: 5 },
  { id: 3, label: 'Applications', value: 3 },
  { id: 4, label: 'Interviews', value: 1 }
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.id} className="p-4 border rounded bg-white">
          <div className="text-sm text-gray-500">{s.label}</div>
          <div className="text-2xl font-semibold">{s.value}</div>
        </div>
      ))}
    </div>
  );
}
