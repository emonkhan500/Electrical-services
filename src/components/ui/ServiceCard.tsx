import { RightArrow } from '@/icon';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface ServiceCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  buttonText: string;
  url?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  id,
  image,
  title,
  description,
  buttonText,
  url
}) => {
  return (
    <div className="h-full max-h-[422px] lg:w-[320px] xl:w-[383px] rounded-t-lg 
                    ">
      {/* Image */}
      <div className="h-[220px] lg:w-[320px] xl:w-[383px] overflow-hidden rounded-t-lg ">
        <Image
          src={image || '/service/doubleworker.png'}
          alt={title}
          width={383}
          height={220}
          className="w-full h-full object-cover rounded-t-lg"
        />
      </div>

      {/* Card Content */}
      <div className="bg-card-bg rounded-b-lg">
        <div className="py-5 px-[15px] flex flex-col gap-y-5">
          <h1 className="text-[26px] font-semibold text-secondary-text leading-[119%]">
            {title}
          </h1>
          <p className="text-white text-[14px] font-medium leading-[122%]">
            {description}
          </p>
          <Link
            href={`/${url}/${id}`}
            className="rounded flex justify-center items-center gap-1.5 bg-secondary-text h-11 w-[163px] text-primary-text transition-transform duration-300 hover:scale-105 hover:shadow-md"
          >
            {buttonText} <RightArrow />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
