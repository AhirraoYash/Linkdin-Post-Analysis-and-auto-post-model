
import React from 'react';
import { LayoutDashboard, TrendingUp, Sparkles, Settings as SettingsIcon, Linkedin } from 'lucide-react';
import type { Page } from '../types';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const navItems: { id: Page; name: string; icon: React.ElementType }[] = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'trend-analyzer', name: 'Trend Analyzer', icon: TrendingUp },
  { id: 'post-generator', name: 'Post Generator', icon: Sparkles },
  { id: 'settings', name: 'Settings', icon: SettingsIcon },
];

const NavItem: React.FC<{
  item: { id: Page; name: string; icon: React.ElementType };
  isActive: boolean;
  onClick: () => void;
}> = ({ item, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-primary text-white'
        : 'text-text-secondary hover:bg-surface hover:text-text-primary'
    }`}
  >
    <item.icon className="w-5 h-5 mr-3" />
    <span className="hidden md:inline">{item.name}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  return (
    <aside className="flex flex-col w-16 md:w-64 bg-surface text-text-primary p-4 border-r border-border">
      <div className="flex items-center mb-8 px-2">
        <Linkedin className="h-8 w-8 text-primary" />
        <h1 className="hidden md:block text-xl font-bold ml-2">Viral Engine</h1>
      </div>
      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            isActive={activePage === item.id}
            onClick={() => setActivePage(item.id)}
          />
        ))}
      </nav>
      <div className="mt-auto hidden md:block p-4 bg-background rounded-lg text-center">
         <p className="text-sm text-text-secondary">Upgrade to Pro</p>
         <p className="text-xs text-gray-500 mt-1">Unlock advanced features</p>
         <button className="mt-3 w-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors">
            Upgrade
         </button>
      </div>
    </aside>
  );
};
