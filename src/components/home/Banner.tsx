'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    bg: '/banner/worker1.png',
  },
  {
    id: 2,
    bg: '/banner/doubleworker.png',
  },
  {
    id: 3,
    bg: '/banner/workers.png',
  },
];

const Banner = () => {
  return (
    <Swiper
      pagination={{
        dynamicBullets: true,
        clickable: true,
      }}
      loop={true}
      modules={[Pagination, Autoplay]}
      className="banner-swiper"
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
      }}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="w-full h-[199px] md:h-[550px] xl:h-[600px] relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.bg})`,
              }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Content Container */}
            <div className="relative h-full wraper flex flex-col items-center mt-[29px] md:mt-[188px] px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-[631px]">
                <h1 className="text-[28px] md:text-[46px] font-bold text-white">
                  Building Tomorrow, Today
                </h1>

                <p className="max-w-[296px] md:max-w-[505px] mx-auto text-[12px] md:text-[20px] font-normal md:font-bold leading-[110%] text-white mb-8 md:mb-10 mt-2 md:mt-3">
                  Trusted construction solutions delivering durability,
                  precision & modern engineering excellence.
                </p>

                <div className="flex flex-row gap-5 justify-center items-center md:mt-11 md:-ml-3">
                  <button className="rounded w-[121px] md:w-[174px] h-9 md:h-[49px] bg-banner-btn-bg text-white flex items-center justify-center text-[16px] font-medium leading-[122%] transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                    READ MORE
                  </button>

                  <Link
                    href="/about-us"
                    className="rounded w-[108px] md:w-40 h-9 md:h-[49px] bg-secondary-text text-primary-text flex items-center justify-center text-[16px] font-medium leading-[122%] transition-transform duration-300 hover:scale-105 hover:shadow-lg"
                  >
                    ABOUT US
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Banner;
