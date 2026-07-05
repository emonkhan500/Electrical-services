'use client';

import { ServiceData } from '@/interface/service.interface';
import Heading from '../ui/Heading';
import ServiceCard from '../ui/ServiceCard';
import { useEffect, useState } from 'react';

const Portfolio = () => {
  const [portfolioData, setPortfolioData] = useState<ServiceData[]>([]);

  useEffect(() => {
    fetch('/json/portfolio.json')
      .then((response) => response.json())
      .then((data) => setPortfolioData(data))
      .catch((error) => console.error('Error fetching service data:', error));
  }, []);

  return (
    <section className="mt-[50px] md:mt-[83px] ">
      <div className="wraper px-5 xl:px-16 2xl:px-[114.5px]">
        <Heading
          title="PORTFOLIO"
          description="Our engineers and technicians bring years of hands-on experience to deliver reliable and high-quality construction work."
        />
        <div className="mt-7 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-5 xl:gap-x-[31px]">
          {portfolioData.map((item) => (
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
