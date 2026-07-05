import Image from "next/image";

const Testimonial = () => {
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
  ];

  return (
    <section className="bg-team-bg mt-[50px] md:my-18">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 wraper px-6 xl:px-16 2xl:px-[114.5px] py-9 md:py-11 gap-y-6.5 gap-x-5 xl:gap-x-[31px]">
        {testimonials.map((testimonial) => (
          <div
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

              <div className="bg-secondary-text w-full h-[165px] flex flex-col pt-23.5 rounded-t text-center">
                <p className="text-[24px] font-bold text-primary-text leading-[122%]">
                  {testimonial.name}
                </p>
                <p className="text-[14px] font-medium text-primary-text leading-[122%] mt-0.5">
                  {testimonial.position}
                </p>
              </div>

              <div className="bg-white h-[141px] rounded-b text-center">
                <p className="text-[14px] font-normal text-primary-text leading-[120%] py-7 px-7">
                  {testimonial.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
