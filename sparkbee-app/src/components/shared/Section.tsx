'use client';

import React, { useState } from 'react';

interface SectionProps {
  readonly icon: string;
  readonly title: string;
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly id?: string;
  readonly defaultOpen?: boolean;
}

export default function Section({ icon, title, children, className = '', id, defaultOpen = true }: SectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`mb-6 ${className}`} id={id}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-amber w-full text-left group no-print-button"
        type="button"
      >
        <span className="text-lg">{icon}</span>
        <h3 className="text-base font-semibold text-navy flex-1">{title}</h3>
        <span className={`text-gray-400 transition-transform duration-200 no-print ${isOpen ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>
      {isOpen && (
        <div className="animate-collapse">
          {children}
        </div>
      )}
    </div>
  );
}
