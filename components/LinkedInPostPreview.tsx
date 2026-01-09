
import React from 'react';
import { ThumbsUp, MessageCircle, Repeat, Send } from 'lucide-react';

interface LinkedInPostPreviewProps {
  content?: string | null;
}

const PostActionButton: React.FC<{ icon: React.ElementType; label: string }> = ({ icon: Icon, label }) => (
  <button className="flex items-center space-x-2 text-text-secondary hover:bg-border px-3 py-2 rounded-md transition-colors">
    <Icon size={20} />
    <span className="hidden sm:inline text-sm font-semibold">{label}</span>
  </button>
);

export const LinkedInPostPreview: React.FC<LinkedInPostPreviewProps> = ({ content }) => {
  const defaultContent = "Click 'Generate Magic' to create a viral LinkedIn post. The AI will analyze your topic and tone to craft the perfect message to engage your audience.";

  return (
    <div className="bg-white dark:bg-surface rounded-lg p-4 border border-border w-full h-full flex flex-col">
      <div className="flex items-center mb-3">
        <img src="https://picsum.photos/seed/linkedin/48/48" alt="Profile" className="w-12 h-12 rounded-full" />
        <div className="ml-3">
          <p className="font-bold text-sm text-black dark:text-text-primary">AI Generated User</p>
          <p className="text-xs text-gray-500 dark:text-text-secondary">SaaS Founder | Building in Public</p>
          <p className="text-xs text-gray-500 dark:text-text-secondary">1d • 🌎</p>
        </div>
      </div>
      <div className="text-sm text-gray-800 dark:text-text-primary flex-grow whitespace-pre-wrap">
        {content || defaultContent}
      </div>
      <div className="flex items-center text-xs text-gray-500 dark:text-text-secondary mt-4">
        <span className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" data-supported-dps="16x16" fill="currentColor" className="text-blue-500" width="16" height="16" focusable="false"><path d="M15 8a7 7 0 11-7-7 7 7 0 017 7zm-9 1.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm4.5-1.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z"></path></svg>
            <span className="ml-1">1,234</span>
        </span>
        <span className="ml-auto">45 comments • 67 reposts</span>
      </div>
      <div className="border-t border-gray-200 dark:border-border mt-2 pt-1 flex justify-around">
        <PostActionButton icon={ThumbsUp} label="Like" />
        <PostActionButton icon={MessageCircle} label="Comment" />
        <PostActionButton icon={Repeat} label="Repost" />
        <PostActionButton icon={Send} label="Send" />
      </div>
    </div>
  );
};
