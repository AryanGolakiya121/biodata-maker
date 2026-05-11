import React from 'react';

export default function TemplateManagement() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Templates</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-md font-medium">
          Add New Template
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
               <p className="text-gray-400">Template Preview</p>
            </div>
            <div className="p-4 flex justify-between items-center border-t">
               <div>
                  <p className="font-bold">Modern Luxury {i}</p>
                  <p className="text-xs text-primary font-medium uppercase">Premium</p>
               </div>
               <button className="text-sm border px-3 py-1 rounded hover:bg-gray-50">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
