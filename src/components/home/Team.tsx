'use client';

import Heading from '../ui/Heading';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination , Autoplay} from 'swiper/modules';
import Image from 'next/image';

const teamInfo = [
  { id: 1, image: '/team/member1.png', name: 'John Dason', position: 'Engineer' },
  { id: 2, image: '/team/member2.png', name: 'Abraham', position: 'Assistant Engineer' },
  { id: 3, image: '/team/member3.png', name: 'Jakarbarg', position: 'Worker' },
  { id: 4, image: '/team/member4.png', name: 'Elon Mask', position: 'Worker' },
  { id: 5, image: '/team/member1.png', name: 'Elon Mask', position: 'Worker' },
];

const Team = () => {
  return (
    <section className="bg-team-bg mt-16 md:mt-24 md:h-[650px]">
      <div className="wraper px-6 xl:px-[115px] pt-9.5 md:pt-[63px] pb-11 md:pb-[65px]">
        <Heading
          title="EXPERIENCED TEAM"
          description="Our engineers and technicians bring years of hands-on experience to deliver reliable and high-quality construction work."
        />
        <Swiper
          slidesPerView={4}
          spaceBetween={30}
          pagination={{ dynamicBullets: true, clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 25 },
            1280: { slidesPerView: 4, spaceBetween: 30 },
          }}
          autoplay={{ delay: 2000 }}
          loop={true}
          modules={[Pagination, Autoplay]}
          className="mySwiper mt-7 md:mt-10"
        >
          {teamInfo.map((member) => (
            <SwiperSlide key={member.id}>
              <div className="relative flex flex-col items-center justify-center h-[380px] bg-white rounded ">
                
                {/* Image */}
                <div className="relative w-full h-full overflow-hidden rounded-t  hover:scale-105 transition-transform duration-300 ">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                 
                </div>

                {/* Info Card */}
                <div className="bg-card-bg absolute z-10 bottom-0 h-20 w-full py-[15px] px-10 rounded-b">
                  <p className="text-[24px] font-semibold leading-[122%] text-white">
                    {member.name}
                  </p>
                  <p className="text-[14px] font-medium leading-[118%] text-white mt-1">
                    {member.position}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Team;
