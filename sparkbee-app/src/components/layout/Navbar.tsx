'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function Navbar() {
  const { isTeacher, toggleMode } = useApp();

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 no-print">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-navy tracking-tight">SPARKBEE</h1>
          <span className="text-sm">🐝</span>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full text-white font-medium bg-amber">
            Classroom Bundle
          </span>
        </Link>

        {/* Subtitle (desktop) */}
        <p className="hidden lg:block text-xs text-gray-400 absolute left-1/2 -translate-x-1/2">
          Arduino Based Makers KIT — 6 Pilot Activities
        </p>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.print()}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-600"
          >
            🖨️ Print
          </button>

          {/* Mode Toggle */}
          <button
            onClick={toggleMode}
            className={`relative flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
              isTeacher
                ? 'bg-purple-100 text-purple-700 border border-purple-300'
                : 'bg-gray-100 text-gray-600 border border-gray-200'
            }`}
          >
            <span>{isTeacher ? '👩‍🏫' : '👨‍🎓'}</span>
            <span>{isTeacher ? 'Teacher' : 'Student'}</span>
            <div className={`w-6 h-3.5 rounded-full transition-colors duration-200 ${isTeacher ? 'bg-purple-400' : 'bg-gray-300'}`}>
              <div className={`w-2.5 h-2.5 rounded-full bg-white mt-0.5 transition-transform duration-200 ${isTeacher ? 'translate-x-3' : 'translate-x-0.5'}`} />
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
