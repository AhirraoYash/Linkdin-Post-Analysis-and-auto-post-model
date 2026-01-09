
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { PostCard } from './PostCard';

const dummyPosts = [
  { topic: "AI Agents", likes: "5k", viralityScore: 98 },
  { topic: "Remote Work", likes: "2k", viralityScore: 85 },
  { topic: "React vs Vue", likes: "10k", viralityScore: 92 },
];

const filterButtons = ["Last 24h", "Top Rated", "Most Comments"];

export const TrendAnalyzer: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("Top Rated");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Trend Analyzer</h1>
        <p className="text-text-secondary mt-1">Discover what's going viral on LinkedIn right now.</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Enter Hashtag or Niche (e.g., #AI)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg pl-12 pr-4 py-3 text-text-primary focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
          />
        </div>
        <div className="flex items-center space-x-2">
          {filterButtons.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                activeFilter === filter
                  ? 'bg-primary text-white'
                  : 'bg-surface hover:bg-border text-text-secondary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyPosts.map(post => (
          <PostCard key={post.topic} {...post} />
        ))}
      </div>
    </div>
  );
};
