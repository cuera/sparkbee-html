'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ActivityCard from '@/components/dashboard/ActivityCard';
import ProgressArc from '@/components/dashboard/ProgressArc';
import { useApp } from '@/context/AppContext';
import { ACTIVITIES } from '@/data/activities';

export default function DashboardPage() {
  const { progress } = useApp();

  return (
    <>
      <Navbar />
      <main className="max-w-[1280px] mx-auto px-6 py-8">
        {/* Activity Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACTIVITIES.map((a, i) => (
            <ActivityCard
              key={a.id}
              activity={a}
              index={i}
              isComplete={progress[a.id]}
            />
          ))}
        </div>

        {/* Progression Arc */}
        <ProgressArc activities={ACTIVITIES} />
      </main>
      <div className="max-w-[1280px] mx-auto px-6 pb-8">
        <Footer />
      </div>
    </>
  );
}
