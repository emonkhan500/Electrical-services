'use client';

import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { id: 1, label: 'Complete Projects', value: 500 },
  { id: 2, label: 'Running Projects', value: 100 },
  { id: 3, label: 'Happy Clients', value: 1500 },
  { id: 4, label: 'Worker', value: 250 },
];

const Rating = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [hasCounted, setHasCounted] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasCounted) {
          setHasCounted(true);
          stats.forEach((stat, index) => {
            let start = 0;
            const increment = Math.ceil(stat.value / 100);
            const interval = setInterval(() => {
              start += increment;
              if (start >= stat.value) {
                start = stat.value;
                clearInterval(interval);
              }
              setCounts((prev) => {
                const newCounts = [...prev];
                newCounts[index] = start;
                return newCounts;
              });
            }, 30);
          });
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [hasCounted]);

  return (
    <section
      ref={sectionRef}
      className="h-[514px] md:h-full lg:h-[215px] bg-cover bg-center relative"
      style={{ backgroundImage: `url('/ratingbg.png')` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div
        className="relative wraper px-8 xl:px-[114.5px] py-[58px] md:py-[69px] grid grid-cols-1 
        md:grid-cols-2 lg:grid-cols-4 gap-y-7.5 md:gap-y-12 gap-x-5 xl:gap-x-[98px]"
      >
        {stats.map((stat, index) => (
          <div
            key={stat.id}
            className="flex flex-col justify-center items-center"
          >
            <p className="text-[40px] font-semibold leading-[120%] text-white">
              {counts[index]}+
            </p>
            <p className="text-[24px] font-semibold leading-[120%] text-white">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rating;
