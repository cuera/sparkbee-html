'use client';

import React from 'react';
import Link from 'next/link';
import Badge from '@/components/shared/Badge';
import type { Activity } from '@/types';

interface ActivityCardProps {
  readonly activity: Activity;
  readonly index: number;
  readonly isComplete?: boolean;
}

export default function ActivityCard({ activity: a, index, isComplete }: ActivityCardProps) {
  return (
    <Link href={`/activity/${a.id}`}>
      <div
        className="cursor-pointer rounded-xl border border-gray-200 overflow-hidden hover:shadow-[0_8px_24px_rgba(27,42,74,0.15)] hover:border-amber transition-all duration-200 group hover:-translate-y-0.5"
        style={{ animationDelay: `${index * 50}ms` }}
      >
        {/* Card Header — Navy gradient */}
        <div
          className="p-4 text-white"
          style={{ background: 'linear-gradient(135deg, #1B2A4A 0%, #2a3f6a 100%)' }}
        >
          <div className="flex justify-between items-start mb-2">
            <Badge color="amber">#{a.id}</Badge>
            <Badge color="blue">{a.grade}</Badge>
          </div>
          <h3 className="font-bold text-sm group-hover:text-amber-ring transition-colors duration-200">
            {a.name}
          </h3>
          <p className="text-[11px] opacity-70 mt-1 line-clamp-2">{a.concept}</p>
        </div>

        {/* Card Body */}
        <div className="p-3 flex items-center justify-between bg-white">
          <div className="flex gap-1.5 flex-wrap">
            <Badge color="green">{a.duration}</Badge>
            <Badge color="purple">{a.level}</Badge>
          </div>
          {isComplete && (
            <span className="text-success text-sm font-bold">✓</span>
          )}
        </div>

        {/* Framework badges */}
        <div className="px-3 pb-3 flex gap-1 flex-wrap">
          <Badge color="blue">{a.ib.split('—')[0].trim()}</Badge>
          <Badge color="green">{a.ngss.split('—')[0].trim()}</Badge>
          <Badge color="amber">{a.nep.split('—')[0].trim()}</Badge>
        </div>
      </div>
    </Link>
  );
}
