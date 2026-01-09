
import React from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon }) => {
  return (
    <div className="bg-surface p-6 rounded-lg border border-border flex items-center space-x-4">
      <div className="bg-primary/20 p-3 rounded-full">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <div>
        <p className="text-sm text-text-secondary">{title}</p>
        <p className="text-2xl font-bold text-text-primary">{value}</p>
      </div>
    </div>
  );
};
