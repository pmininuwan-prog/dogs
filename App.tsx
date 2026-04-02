
import React, { useState, useCallback } from 'react';
import { PostTone, GeneratedPost, GenerationStatus } from './types';
import { generatePostCaption, generatePostImage } from './services/geminiService';
import { PostPreview } from './components/PostPreview';
import { PostForm } from './components/PostForm';
import { Header } from './components/Header';
import { Sparkles, AlertCircle, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [post, setPost] = useState<GeneratedPost | null>(null);

  const handleGenerate = async (userInput: string, tone: PostTone) => {
    try {
      setStatus('generating-text');
      setError(null);

      // 1. Generate Caption
      const caption = await generatePostCaption(userInput, tone);
      
      setStatus('generating-image');
      
      // 2. Generate Image
      const imageUrl = await generatePostImage(userInput, caption);

      setPost({
        caption,
        images: [imageUrl],
        tone
      });
      setStatus('completed');
    } catch (err) {
      console.error(err);
      setError('Something went wrong during generation. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] pb-12">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Left Side: Input Form */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Sparkles className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Create a Post</h2>
                  <p className="text-sm text-gray-500">Describe your idea and we'll handle the rest.</p>
                </div>
              </div>

              <PostForm 
                onGenerate={handleGenerate} 
                isGenerating={status === 'generating-text' || status === 'generating-image'} 
              />

              {status !== 'idle' && status !== 'completed' && (
                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center gap-4">
                  <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  <span className="text-sm font-medium text-blue-700">
                    {status === 'generating-text' ? 'Drafting the perfect caption...' : 'Creating stunning visuals...'}
                  </span>
                </div>
              )}

              {error && (
                <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-100 flex items-center gap-3 text-red-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-lg text-white">
              <h3 className="font-bold text-lg mb-2">Pro Tip</h3>
              <p className="text-sm text-blue-50 leading-relaxed">
                Be specific with your prompt! Instead of "coffee shop", try "warm cozy aesthetic of a local coffee shop on a rainy afternoon".
              </p>
            </div>
          </div>

          {/* Right Side: Preview */}
          <div className="sticky top-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4 px-2">Live Preview</h3>
            {post ? (
              <PostPreview post={post} />
            ) : (
              <div className="aspect-[4/5] bg-white rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-gray-300" />
                </div>
                <h4 className="text-lg font-semibold text-gray-400">Post preview will appear here</h4>
                <p className="text-sm text-gray-400 mt-2">Fill out the form on the left to generate your first social post.</p>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
