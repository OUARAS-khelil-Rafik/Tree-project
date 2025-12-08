import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ComplexityGraphProps {
  title: string;
  type?: 'line' | 'bar';
}

// Sample data for algorithm complexity
const algorithmData = [
  { name: 'Array', access: 1, search: 'O(n)', insert: 'O(n)', delete: 'O(n)' },
  { name: 'Linked List', access: 'O(n)', search: 'O(n)', insert: 'O(1)', delete: 'O(1)' },
  { name: 'Binary Search Tree', access: 'O(log n)', search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)' },
  { name: 'Hash Table', access: 'O(1)', search: 'O(1)', insert: 'O(1)', delete: 'O(1)' },
];

const complexityNumData = [
  { size: 10, linear: 10, nlogn: 33, quadratic: 100, cubic: 1000 },
  { size: 50, linear: 50, nlogn: 282, quadratic: 2500, cubic: 125000 },
  { size: 100, linear: 100, nlogn: 664, quadratic: 10000, cubic: 1000000 },
  { size: 500, linear: 500, nlogn: 4482, quadratic: 250000, cubic: 125000000 },
  { size: 1000, linear: 1000, nlogn: 9965, quadratic: 1000000, cubic: 1000000000 },
];

export const ComplexityGraph: React.FC<ComplexityGraphProps> = ({ title, type = 'line' }) => {
  if (type === 'line') {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-blue-400">📊</span> {title}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={complexityNumData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="size" stroke="#999" />
            <YAxis stroke="#999" scale="log" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #666' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="linear" 
              stroke="#10b981" 
              dot={false}
              name="O(n)"
              strokeWidth={2}
            />
            <Line 
              type="monotone" 
              dataKey="nlogn" 
              stroke="#3b82f6" 
              dot={false}
              name="O(n log n)"
              strokeWidth={2}
            />
            <Line 
              type="monotone" 
              dataKey="quadratic" 
              stroke="#f59e0b" 
              dot={false}
              name="O(n²)"
              strokeWidth={2}
            />
            <Line 
              type="monotone" 
              dataKey="cubic" 
              stroke="#ef4444" 
              dot={false}
              name="O(n³)"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-2xl">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-purple-400">📈</span> {title}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-300">
          <thead>
            <tr className="border-b border-gray-600">
              <th className="px-4 py-2 text-left text-white font-semibold">Data Structure</th>
              <th className="px-4 py-2 text-center">Access</th>
              <th className="px-4 py-2 text-center">Search</th>
              <th className="px-4 py-2 text-center">Insert</th>
              <th className="px-4 py-2 text-center">Delete</th>
            </tr>
          </thead>
          <tbody>
            {algorithmData.map((row, idx) => (
              <tr key={idx} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                <td className="px-4 py-3 font-semibold text-blue-400">{row.name}</td>
                <td className="px-4 py-3 text-center">{row.access}</td>
                <td className="px-4 py-3 text-center">{row.search}</td>
                <td className="px-4 py-3 text-center text-green-400">{row.insert}</td>
                <td className="px-4 py-3 text-center text-red-400">{row.delete}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
