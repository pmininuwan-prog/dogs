
import React from 'react';
import { Layout, Facebook } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm">
              <Layout className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              SocialPost AI
            </span>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center gap-6 mr-6 text-sm font-medium text-gray-500">
                <a href="#" className="hover:text-blue-600 transition-colors">How it works</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Pricing</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Template Gallery</a>
             </div>
             <button className="flex items-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white px-4 py-2 rounded-full font-semibold text-sm shadow-sm transition-all">
                <Facebook className="w-4 h-4 fill-current" />
                Connect Page
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
