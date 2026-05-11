'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Preview } from './Preview';

export const Builder = () => {
  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-gray-50">
      {/* Sidebar - Controls */}
      <div className="w-full md:w-[400px] p-6 border-r bg-white overflow-y-auto shadow-lg">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Biodata Editor</h2>
          <button className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
            Save Draft
          </button>
        </div>
        <Sidebar />
      </div>

      {/* Main Content - Preview */}
      <div className="flex-1 p-8 overflow-y-auto bg-slate-200">
        <div className="flex justify-center mb-4 gap-4">
           <button className="bg-white border text-gray-700 px-4 py-2 rounded-md shadow-sm hover:bg-gray-50 transition-colors">
             Download PDF
           </button>
           <button className="bg-white border text-gray-700 px-4 py-2 rounded-md shadow-sm hover:bg-gray-50 transition-colors">
             Share Link
           </button>
        </div>
        <Preview />
      </div>
    </div>
  );
};
