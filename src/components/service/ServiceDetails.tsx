import { RightBlock } from '@/icon';
import Image from 'next/image';

const ServiceDetails = () => {
   const services = [
    "Engineering & Design",
    "Industry Training",
    "Digital Enterprise",
    "Program Management",
    "Analytics & Research",
    "Health & Safety",
  ]
  return (
    <section className="mt-[50px] md:my-20">
      <div className="wraper px-6 xl:px-[115px] flex flex-col lg:flex-row gap-[50px] md:gap-[19px]">
        <div className="flex flex-col gap-7.5 ">
          <div className="h-full xl:h-[604px] w-full lg:w-[650px] xl:w-[791px]">
            <Image
              src="/service/doubleworker.png"
              height={604}
              width={791}
              alt="worker"
              className="w-full h-full object-center object-cover"
            />
          </div>
          <p className="text-[14px] font-normal leading-[157.143%] w-full lg:w-[650px] xl:w-[791px]">
            APIXs is a modern, full-service construction and engineering company
            committed to redefining the standards of infrastructure development.
            Built on a foundation of trust, innovation, and excellence, APIXs
            has become a reliable partner for residential, commercial, and
            industrial projects of all scales. Our philosophy is simple — to
            build with integrity, deliver with precision, and exceed
            expectations in every project we undertake. <br />
            Over the years, APIXs has grown into a distinguished leader in the
            construction industry by combining advanced engineering techniques
            with strong project management capabilities. We believe that
            successful construction requires more than just technical skills —
            it demands passion, responsibility, and a deep understanding of how
            every structure contributes <br />
            Our portfolio includes residential buildings, commercial complexes,
            industrial setups, interior development, renovation works, landscape
            design, and infrastructure enhancement projects. Every project
            reflects our core values — quality, sustainability, and reliability.
            Whether we are building a family home or a large commercial
            facility, APIXs ensures that every detail aligns with international
            standards and modern engineering practices.
          </p>
        </div>
        {/* 2nd div */}
       <div className="w-[400px] text-primary-text border border-border h-auto py-4.5 px-4.5 max-h-[274px] ">
      {/* Services Title with Yellow Underline */}
      <h2 className="text-[28px] font-semibold border-b-2 border-secondary-text inline-block leading-[125%]">Services</h2>

      {/* Services List */}
      <div className='mt-3 ml-2'>
        {services.map((service, index) => (
          <div
            key={index}
            className="flex gap-4.5 items-center py-[5.7px] border-t border-border  "
          >
            {/* Arrow Bullet */}
            <RightBlock/>

            {/* Service Text */}
            <span className=" text-sm font-normal ">{service}</span>
          </div>
        ))}
      </div>
    </div>
      </div>
    </section>
  );
};

export default ServiceDetails;
