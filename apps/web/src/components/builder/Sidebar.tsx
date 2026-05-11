'use client';

import React from 'react';
import { useBuilderStore } from '@/store/builder.store';

export const Sidebar = () => {
  const { data, updatePersonalInfo } = useBuilderStore();

  return (
    <div className="space-y-6">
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
