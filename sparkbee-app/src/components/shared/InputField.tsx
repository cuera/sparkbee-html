'use client';

import React from 'react';

interface InputFieldProps {
  readonly label?: string;
  readonly multiline?: boolean;
  readonly value?: string;
  readonly onChange?: (val: string) => void;
  readonly placeholder?: string;
}

export default function InputField({ label, multiline, value, onChange, placeholder }: InputFieldProps) {
  const baseClass = 'w-full border border-gray-200 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-ring focus:bg-white transition-all';

  return (
    <div className="mb-2">
      {label && <label className="block text-xs text-gray-500 mb-1">{label}</label>}
      {multiline ? (
        <textarea
          className={`${baseClass} min-h-[60px] resize-y`}
          placeholder={placeholder || 'Write your answer here...'}
          value={value || ''}
          onChange={e => onChange?.(e.target.value)}
        />
      ) : (
        <input
          type="text"
          className={baseClass}
          placeholder={placeholder || 'Write here...'}
          value={value || ''}
          onChange={e => onChange?.(e.target.value)}
        />
      )}
    </div>
  );
}
