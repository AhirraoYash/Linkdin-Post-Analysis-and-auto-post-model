
import React, { useState } from 'react';
import { LinkedInPostPreview } from './LinkedInPostPreview';
import { Sparkles, Loader2 } from 'lucide-react';

export const PostGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Professional');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPost, setGeneratedPost] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!topic) return;
    setIsGenerating(true);
    setGeneratedPost(null);

    setTimeout(() => {
      const dummyPost = `🚀 Unlocking the Power of ${topic} 🚀

In today's fast-paced digital world, mastering ${topic.toLowerCase()} is no longer optional—it's essential for growth. Here's a ${tone.toLowerCase()} take on why:

1️⃣ Innovation Driver: ${topic} is at the core of recent breakthroughs, pushing boundaries and creating new opportunities.

2️⃣ Efficiency Multiplier: Adopting ${topic.toLowerCase()} strategies has shown a significant increase in productivity across leading industries.

3️⃣ Future-Proofing Careers: The skills related to ${topic} are in high demand. Are you upskilling to stay relevant?

What are your thoughts on the impact of ${topic.toLowerCase()}? Drop a comment below! 👇

#${topic.replace(/\s+/g, '')} #Innovation #FutureOfWork #Tech`;
      
      setGeneratedPost(dummyPost);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Post Generator</h1>
        <p className="text-text-secondary mt-1">Craft the perfect viral post with the power of AI.</p>
      </div>
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface p-6 rounded-lg border border-border flex flex-col space-y-6">
          <h2 className="text-xl font-semibold">Controls</h2>
          <div className="space-y-2">
            <label htmlFor="topic" className="text-sm font-medium text-text-secondary">Topic</label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., The Future of AI"
              className="w-full bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="tone" className="text-sm font-medium text-text-secondary">Tone</label>
            <select
              id="tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:ring-2 focus:ring-primary focus:border-primary outline-none transition appearance-none"
            >
              <option>Professional</option>
              <option>Controversial</option>
              <option>Storytelling</option>
            </select>
          </div>
          <div className="flex-grow"></div>
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !topic}
            className="w-full flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <Loader2 className="animate-spin mr-2" size={20} />
            ) : (
              <Sparkles className="mr-2" size={20} />
            )}
            {isGenerating ? 'Generating...' : 'Generate Magic'}
          </button>
        </div>
        <div className="bg-surface p-2 rounded-lg border border-border flex items-center justify-center">
          {isGenerating ? (
            <div className="text-center text-text-secondary">
              <Loader2 className="animate-spin h-12 w-12 mx-auto mb-4" />
              <p className="font-semibold">AI is crafting your post...</p>
              <p className="text-sm">This will just take a moment.</p>
            </div>
          ) : (
            <LinkedInPostPreview content={generatedPost} />
          )}
        </div>
      </div>
    </div>
  );
};
