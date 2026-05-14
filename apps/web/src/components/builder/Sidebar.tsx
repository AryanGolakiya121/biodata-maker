'use client';

import React from 'react';
import { useBuilderStore } from '@/store/builder.store';
import { SectionManager } from './SectionManager';

export const Sidebar = () => {
  const { data, updatePersonalInfo } = useBuilderStore();

  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">Reorder Sections</h3>
        <SectionManager />
      </section>

      <div className="h-px bg-gray-100" />

      <section>
        <h3 className="text-lg font-semibold mb-3">Personal Details</h3>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 border rounded"
            value={data.personalDetails.fullName}
            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={data.personalDetails.email}
            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
          />
          <input
            type="text"
            placeholder="Phone"
            className="w-full p-2 border rounded"
            value={data.personalDetails.phone}
            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
          />
        </div>
      </section>

      {/* More sections can be added here */}
    </div>
  );
};
