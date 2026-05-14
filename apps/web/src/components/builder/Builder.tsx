'use client';

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Preview } from './Preview';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Eye, Edit3, Download, Share2 } from 'lucide-react';
import api from '@/lib/api';

export const Builder = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleDownloadPdf = async () => {
    try {
      const previewHtml = document.getElementById('biodata-preview')?.outerHTML;
      const response = await api.post('/pdf/generate', { html: previewHtml }, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'biodata.pdf');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error('PDF generation failed', error);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-slate-50">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b shadow-sm">
        <h2 className="text-xl font-bold text-primary">BioMaker</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="p-2 rounded-full bg-slate-100 text-gray-700"
          >
            {showPreview ? <Edit3 size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      {/* Sidebar - Controls */}
      <motion.div
        initial={false}
        animate={{
          width: isSidebarOpen ? '400px' : '0px',
          x: showPreview ? -400 : 0
        }}
        className={`fixed md:relative z-20 h-full bg-white border-r overflow-y-auto shadow-xl md:shadow-none transition-all duration-300 ${showPreview ? 'hidden md:block' : 'block'}`}
      >
        <div className="p-6 min-w-[320px]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Biodata Editor</h2>
            <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:bg-primary/90 transition-all active:scale-95">
              Save Draft
            </button>
          </div>
          <Sidebar />
        </div>
      </motion.div>

      {/* Main Content - Preview */}
      <div className={`flex-1 flex flex-col h-full bg-slate-200 transition-all duration-300 ${!showPreview ? 'hidden md:flex' : 'flex'}`}>
        {/* Preview Actions Bar */}
        <div className="bg-white/80 backdrop-blur-md border-b p-4 flex justify-center gap-4 sticky top-0 z-10">
           <button
             onClick={handleDownloadPdf}
             className="flex items-center gap-2 bg-white border text-gray-700 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-50 transition-all active:scale-95 font-medium"
           >
             <Download size={18} />
             Download PDF
           </button>
           <button className="flex items-center gap-2 bg-white border text-gray-700 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-50 transition-all active:scale-95 font-medium">
             <Share2 size={18} />
             Share
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto"
          >
            <Preview />
          </motion.div>
        </div>
      </div>

      {/* Mobile Navigation Toggle */}
      <button
        onClick={() => setShowPreview(!showPreview)}
        className="md:hidden fixed bottom-6 right-6 z-30 p-4 rounded-full bg-primary text-white shadow-2xl active:scale-90 transition-transform"
      >
        {showPreview ? <Edit3 size={24} /> : <Eye size={24} />}
      </button>
    </div>
  );
};
