
import React from 'react';
import { GeneratedPost } from '../types';
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal, Globe, Download, Copy, Check } from 'lucide-react';

interface PostPreviewProps {
  post: GeneratedPost;
}

export const PostPreview: React.FC<PostPreviewProps> = ({ post }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(post.caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = post.images[0];
    link.download = 'social-post-image.png';
    link.click();
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden max-w-[500px] mx-auto">
        {/* Post Header */}
        <div className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">AI</span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 leading-tight">Your Page Name</h4>
              <div className="flex items-center gap-1 text-[11px] text-gray-500 font-medium">
                <span>Just now</span>
                <span>•</span>
                <Globe className="w-3 h-3" />
              </div>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreHorizontal className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Post Content */}
        <div className="px-4 pb-3">
          <p className="text-sm text-gray-900 whitespace-pre-wrap leading-relaxed">
            {post.caption}
          </p>
        </div>

        {/* Post Image */}
        <div className="relative group aspect-square bg-gray-100">
          <img 
            src={post.images[0]} 
            alt="Generated Content" 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Stats Row */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center -space-x-1">
            <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center border-2 border-white">
              <ThumbsUp className="w-2.5 h-2.5 text-white fill-current" />
            </div>
            <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center border-2 border-white">
               <span className="text-[8px]">❤️</span>
            </div>
            <span className="text-xs text-gray-500 font-medium ml-2">You and 42 others</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
            <span>12 Comments</span>
            <span>4 Shares</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-1 py-1 grid grid-cols-3">
          <button className="flex items-center justify-center gap-2 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors font-semibold text-sm">
            <ThumbsUp className="w-5 h-5" />
            Like
          </button>
          <button className="flex items-center justify-center gap-2 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors font-semibold text-sm">
            <MessageCircle className="w-5 h-5" />
            Comment
          </button>
          <button className="flex items-center justify-center gap-2 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors font-semibold text-sm">
            <Share2 className="w-5 h-5" />
            Share
          </button>
        </div>
      </div>

      {/* Export Controls */}
      <div className="flex items-center justify-center gap-3">
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Caption
            </>
          )}
        </button>
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm active:scale-95"
        >
          <Download className="w-4 h-4" />
          Download Image
        </button>
      </div>
    </div>
  );
};
