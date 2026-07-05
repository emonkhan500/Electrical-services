'use client';

import React from 'react';

interface SharedBannerProps {
  title: string;
}

const SharedBanner: React.FC<SharedBannerProps> = ({ title }) => {
  return (
    <div className="w-full h-[130px] md:h-[250px] xl:h-[240px] relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/banner/secondarybanner.png)' }}
      ></div>
      <div className="relative h-full wraper flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
        <div className="text-center ">
          <h1 className="text-[24px] md:text-[46px] font-semibold md:font-bold text-white leading-[120%] tracking-[%]">
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default SharedBanner;
