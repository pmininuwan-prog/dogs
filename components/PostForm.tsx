
import React, { useState } from 'react';
import { PostTone } from '../types';
import { Send, Zap } from 'lucide-react';

interface PostFormProps {
  onGenerate: (prompt: string, tone: PostTone) => void;
  isGenerating: boolean;
}

export const PostForm: React.FC<PostFormProps> = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState<PostTone>(PostTone.PROFESSIONAL);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt, tone);
    }
  };

  const tones = Object.values(PostTone);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          What is your post about?
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. A new product launch for a sustainable water bottle, focusing on eco-friendly lifestyle..."
          className="w-full min-h-[140px] p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none text-gray-800"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Select Post Tone
        </label>
        <div className="flex flex-wrap gap-2">
          {tones.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                tone === t
                  ? 'bg-blue-600 text-white shadow-md scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isGenerating || !prompt.trim()}
        className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
          isGenerating || !prompt.trim()
            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]'
        }`}
      >
        {isGenerating ? (
          <>
            <Zap className="w-5 h-5 animate-pulse" />
            Generating Brilliance...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Generate Magic Post
          </>
        )}
      </button>
    </form>
  );
};
