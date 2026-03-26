'use client';

import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'student-info', icon: '📋', label: 'Student Info' },
  { id: 'outcomes', icon: '🎯', label: 'Outcomes' },
  { id: 'context', icon: '🌍', label: 'Context' },
  { id: 'vocabulary', icon: '📖', label: 'Vocabulary' },
  { id: 'components', icon: '🔧', label: 'Components' },
  { id: 'pre-inquiry', icon: '🤔', label: 'Pre-Inquiry' },
  { id: 'circuit', icon: '⚡', label: 'Circuit' },
  { id: 'procedure', icon: '🛠️', label: 'Procedure' },
  { id: 'code', icon: '💻', label: 'Code' },
  { id: 'observation', icon: '🔬', label: 'Observation' },
  { id: 'analysis', icon: '🧠', label: 'Analysis' },
  { id: 'conclusion', icon: '✅', label: 'Conclusion' },
  { id: 'self-assessment', icon: '📊', label: 'Self-Assessment' },
  { id: 'extensions', icon: '🚀', label: 'Extensions' },
];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('student-info');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          // Pick the one closest to the top of the viewport
          const top = visible.reduce((a, b) =>
            Math.abs(a.boundingClientRect.top) < Math.abs(b.boundingClientRect.top) ? a : b
          );
          setActiveSection(top.target.id);
        }
      },
      { threshold: 0.2, rootMargin: '-80px 0px -60% 0px' }
    );

    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="no-print fixed left-0 top-16 w-[220px] h-[calc(100vh-4rem)] bg-white border-r border-gray-200 overflow-y-auto py-4 z-40">
      <div className="px-3 mb-3">
        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold px-2">Sections</p>
      </div>
      <nav className="space-y-0.5 px-2">
        {SECTIONS.map(s => (
          <button
            key={s.id}
            onClick={() => scrollToSection(s.id)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-xs transition-all duration-150
              ${activeSection === s.id
                ? 'bg-amber-light text-navy font-semibold border-l-[3px] border-amber'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 border-l-[3px] border-transparent'
              }`}
          >
            <span className="text-sm">{s.icon}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
