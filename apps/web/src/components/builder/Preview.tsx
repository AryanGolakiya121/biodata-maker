'use client';

import React from 'react';
import { useBuilderStore } from '@/store/builder.store';

export const Preview = () => {
  const { data } = useBuilderStore();

  return (
    <div id="biodata-preview" className="max-w-[800px] mx-auto bg-white shadow-2xl min-h-[1122px] p-12 flex flex-col items-center">
      <h1 className="text-4xl font-serif text-primary border-b-2 border-primary pb-2 mb-8 w-full text-center">
        BIODATA
      </h1>

      <div className="w-full grid grid-cols-1 gap-8">
        <section className="border-l-4 border-primary pl-6 py-2">
          <h2 className="text-xl font-bold uppercase tracking-wider text-gray-700 mb-4">Personal Information</h2>
          <div className="grid grid-cols-2 gap-4 text-lg">
            <span className="font-semibold text-gray-600">Full Name:</span>
            <span>{data.personalDetails.fullName || '—'}</span>

            <span className="font-semibold text-gray-600">Date of Birth:</span>
            <span>{data.personalDetails.dob || '—'}</span>

            <span className="font-semibold text-gray-600">Phone:</span>
            <span>{data.personalDetails.phone || '—'}</span>

            <span className="font-semibold text-gray-600">Email:</span>
            <span>{data.personalDetails.email || '—'}</span>
          </div>
        </section>
      </div>
    </div>
  );
};
