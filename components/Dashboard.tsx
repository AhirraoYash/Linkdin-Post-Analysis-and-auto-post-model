
import React from 'react';
import { StatsCard } from './StatsCard';
import { BarChart3, Star, Lightbulb } from 'lucide-react';

const recentActivities = [
  { action: "Analyzed post on #AI", time: "2 hours ago" },
  { action: "Generated post on 'React Hooks'", time: "5 hours ago" },
  { action: "Found new trend: 'AI Wrappers'", time: "1 day ago" },
  { action: "Analyzed post on #Marketing", time: "2 days ago" },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1">Welcome back, here's your performance snapshot.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard title="Total Posts Analyzed" value="1,240" icon={BarChart3} />
        <StatsCard title="Avg Virality Score" value="85%" icon={Star} />
        <StatsCard title="New Trends Found" value="12" icon={Lightbulb} />
      </div>

      <div className="bg-surface p-6 rounded-lg border border-border">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="p-3 text-sm font-semibold text-text-secondary">Action</th>
                <th className="p-3 text-sm font-semibold text-text-secondary">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentActivities.map((activity, index) => (
                <tr key={index} className="border-b border-border last:border-b-0 hover:bg-background">
                  <td className="p-3 text-text-primary">{activity.action}</td>
                  <td className="p-3 text-text-secondary">{activity.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
