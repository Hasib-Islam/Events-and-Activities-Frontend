'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface AnalyticsDashboardProps {
  data: {
    month: string;
    revenue: number;
    bookings: number;
    events: number;
  }[];
}

export default function AnalyticsDashboard({ data }: AnalyticsDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-primary-500/10 to-secondary-500/10 border border-primary-500/30 rounded-2xl p-6">
          <h3 className="text-gray-400 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold text-white">
            $
            {data.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-6">
          <h3 className="text-gray-400 mb-2">Total Bookings</h3>
          <p className="text-3xl font-bold text-white">
            {data
              .reduce((sum, item) => sum + item.bookings, 0)
              .toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-6">
          <h3 className="text-gray-400 mb-2">Events Hosted</h3>
          <p className="text-3xl font-bold text-white">
            {data.reduce((sum, item) => sum + item.events, 0).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">
          Monthly Performance
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  borderColor: '#475569',
                  color: '#f1f5f9',
                }}
              />
              <Bar dataKey="revenue" fill="#8b5cf6" name="Revenue ($)" />
              <Bar dataKey="bookings" fill="#06b6d4" name="Bookings" />
              <Bar dataKey="events" fill="#f59e0b" name="Events" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
