import React from 'react';
import { FaUsers } from 'react-icons/fa';
import { LuCalendarDays, LuMedal } from 'react-icons/lu';
import { MdOutlineReviews } from 'react-icons/md';
import { site } from '../data/site';

const TrustStrip = () => {
  const items = [
    { icon: LuCalendarDays, value: site.stats.yearsExperience, label: 'Years Experience' },
    { icon: LuMedal, value: site.stats.totalAchievements, label: 'Total Achievements' },
    { icon: FaUsers, value: site.stats.totalStudents, label: 'Total Students' },
    { icon: MdOutlineReviews, value: site.stats.positiveReviews, label: 'Positive Reviews' },
  ];

  return (
    <section aria-label="School highlights" className="w-full bg-teal text-white py-6 sm:py-8 border-y-4 border-gold">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3.5 justify-center lg:justify-start">
                <div className="w-11 h-11 rounded-xl bg-white/15 text-gold flex items-center justify-center shrink-0">
                  <Icon className="text-xl" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-extrabold text-base sm:text-xl text-white break-words">
                    {item.value}
                  </p>
                  <p className="text-xs sm:text-sm text-white/85">{item.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
