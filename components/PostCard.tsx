
import React from 'react';
import { ThumbsUp, Flame } from 'lucide-react';

interface PostCardProps {
  topic: string;
  likes: string;
  viralityScore: number;
}

export const PostCard: React.FC<PostCardProps> = ({ topic, likes, viralityScore }) => {
  const handleAnalyze = () => {
    console.log(`Analyzing post about: ${topic}`);
  };

  const getViralityColor = (score: number) => {
    if (score > 95) return 'text-red-400';
    if (score > 89) return 'text-orange-400';
    return 'text-yellow-400';
  }

  return (
    <div className="bg-surface p-5 rounded-lg border border-border flex flex-col justify-between space-y-4 transform hover:-translate-y-1 transition-transform duration-200">
      <div>
        <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-text-primary">{topic}</h3>
            <div className={`flex items-center space-x-1 text-sm font-semibold ${getViralityColor(viralityScore)}`}>
              <Flame size={16} />
              <span>{viralityScore}/100</span>
            </div>
        </div>
        <p className="text-sm text-text-secondary mt-2">A viral post discussing the impact and future of {topic.toLowerCase()}.</p>
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-text-secondary">
          <ThumbsUp size={16} />
          <span className="text-sm font-medium">{likes} Likes</span>
        </div>
        <button 
          onClick={handleAnalyze}
          className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Analyze This
        </button>
      </div>
    </div>
  );
};
