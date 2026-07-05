'use client';

import { ServiceData } from '@/interface/service.interface';
import ServiceCard from '../ui/ServiceCard';
import { useEffect, useState } from 'react';

const Portfolio = () => {
  const [serviceData, setServiceData] = useState<ServiceData[]>([]);
  console.log(serviceData);

  useEffect(() => {
    fetch('/json/service.json')
      .then((response) => response.json())
      .then((data) => setServiceData(data))
      .catch((error) => console.error('Error fetching service data:', error));
  }, []);

  return (
    <section className="mt-[50px] md:my-20">
      <div className="wraper px-6 xl:px-16 2xl:px-[114.5px]">
        <div className="mt-7.5 md:mt-9.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-7.5 gap-x-5 xl:gap-x-[31px]">
          {serviceData.map((item) => (
            <ServiceCard
              key={item.id}
              url='portfolio'
              id={item.id}
              image={item.imageSrc}
              title={item.title}
              description={item.description}
              buttonText="Read More"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
