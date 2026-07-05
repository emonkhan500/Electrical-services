'use client';
import Heading from '../ui/Heading';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination , Autoplay} from 'swiper/modules';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    image: '/testimonial/client1.png',
    name: 'Adom Dason',
    position: 'CEO, Cohgres group',
    message:
      'I am extremely satisfied with the service. The communication was smooth, and the work was delivered exactly as promised. Highly recommended, Very responsive and understood my requirements perfectly.',
  },
  {
    id: 2,
    image: '/testimonial/client2.png',
    name: 'John Linkon',
    position: 'CEO, Ongres group',
    message:
      'I am extremely satisfied with the service. The communication was smooth, and the work was delivered exactly as promised. Highly recommended, Very responsive and understood my requirements perfectly.',
  },
  {
    id: 3,
    image: '/testimonial/client3.png',
    name: 'Abif Tohs',
    position: 'CEO, Gesuns group',
    message:
      'I am extremely satisfied with the service. The communication was smooth, and the work was delivered exactly as promised. Highly recommended, Very responsive and understood my requirements perfectly.',
  },
  {
    id: 4,
    image: '/testimonial/client3.png',
    name: 'Abif Tohs',
    position: 'CEO, Gesuns group',
    message:
      'I am extremely satisfied with the service. The communication was smooth, and the work was delivered exactly as promised. Highly recommended, Very responsive and understood my requirements perfectly.',
  },
  {
    id: 5,
    image: '/testimonial/client2.png',
    name: 'John Linkon',
    position: 'CEO, Ongres group',
    message:
      'I am extremely satisfied with the service. The communication was smooth, and the work was delivered exactly as promised. Highly recommended, Very responsive and understood my requirements perfectly.',
  },
  {
    id: 6,
    image: '/testimonial/client3.png',
    name: 'Abif Tohs',
    position: 'CEO, Gesuns group',
    message:
      'I am extremely satisfied with the service. The communication was smooth, and the work was delivered exactly as promised. Highly recommended, Very responsive and understood my requirements perfectly.',
  },
  {
    id: 7,
    image: '/testimonial/client3.png',
    name: 'Abif Tohs',
    position: 'CEO, Gesuns group',
    message:
      'I am extremely satisfied with the service. The communication was smooth, and the work was delivered exactly as promised. Highly recommended, Very responsive and understood my requirements perfectly.',
  },
];

const ClientSay = () => {
  return (
    <section
      className="mt-12.5 md:mt-20 md:h-[714px] relative bg-cover bg-center"
      style={{ backgroundImage: `url('/testimonial/testimonialbg.png')` }}
    >
      <div className="wraper pt-9 md:pt-[62px] px-6 pb-20 lg:px-2 xl:px-[114.5]">
        <Heading
          title="WHAT OUR CLIENTS SAY"
          description="Our engineers and technicians bring years of hands-on experience to deliver reliable and high-quality construction work"
        />

        <Swiper
          slidesPerView={3}
          spaceBetween={31}
          pagination={{ dynamicBullets: true, clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 25 },
            1440: { slidesPerView: 3, spaceBetween: 30 },
          }}
          loop={true}
          modules={[Pagination , Autoplay]}
          autoplay={{ delay: 2000 }}
          className="mySwiper mt-6 md:mt-9 w-full"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide
              key={testimonial.id}
              className="relative w-[383px] pt-[88px]"
            >
              <div className="relative flex flex-col items-center justify-center h-full max-h-[306px] bg-white rounded">
                <div className="absolute -mt-80 z-40 border-[6px] border-transparent">
                  <Image
                    src={testimonial.image}
                    alt=""
                    width={137}
                    height={153}
                  />
                </div>

                <div className="bg-secondary-text w-full h-[165px] flex flex-col pt-23.5 rounded-t">
                  <p className="text-[24px] font-bold text-primary-text leading-[122%]">
                    {testimonial.name}
                  </p>
                  <p className="text-[14px] font-medium text-primary-text leading-[122%] mt-0.5">
                    {testimonial.position}
                  </p>
                </div>

                <div className="bg-white h-[141px] rounded-b">
                  <p className="text-[14px] font-normal text-primary-text leading-[120%] py-7 px-7">
                    {testimonial.message}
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

export default ClientSay;
