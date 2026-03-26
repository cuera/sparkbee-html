import React from 'react';
import type { Activity } from '@/types';

interface ProgressArcProps {
  readonly activities: Activity[];
}

const LABELS = [
  'Basic Output',
  'Analog Output (PWM)',
  'Sensor Input',
  'Motor Control',
  'Full Robot',
  'IoT Sensor System',
];

export default function ProgressArc({ activities }: ProgressArcProps) {
  return (
    <div className="mt-8 p-5 rounded-xl bg-navy-bg">
      <h3 className="text-sm font-semibold mb-3 text-navy">Progression Arc</h3>
      <div className="flex items-center gap-1.5 flex-wrap">
        {activities.map((a, i) => (
          <React.Fragment key={a.id}>
            <div className="px-3 py-2 rounded-lg text-white text-center min-w-[100px] bg-navy">
              <span className="font-bold text-xs">#{a.id}</span>
              <br />
              <span className="text-[10px] opacity-80">{a.name.split(' ').slice(0, 2).join(' ')}</span>
            </div>
            {i < activities.length - 1 && (
              <span className="text-amber font-bold text-lg">→</span>
            )}
          </React.Fragment>
        ))}
      </div>
      <p className="text-[11px] text-gray-500 mt-3">
        {LABELS.join(' → ')}
      </p>
    </div>
  );
}
