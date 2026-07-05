import Image from 'next/image';
import Marquee from 'react-fast-marquee';
import Heading from '../ui/Heading';

const brandSlider = [
  '/partner/puma.png',
  '/partner/porshe.png',
  '/partner/ferrari.png',
  '/partner/samsung.png',
  '/partner/ferrari.png',
];
const Partner = () => {
  return (
    <section className="mt-[50px] md:mt-20">
      <div className=" ">
        <Heading
          title="OUR PARTNER"
          description="Our engineers and technicians bring years of hands-on experience to deliver reliable and high-quality construction work."
        />
        <Marquee className="flex justify-center items-center mt-7.5 md:mt-10 lg:mt-10  max-h-[68px] md:max-h-[126px]">
          {brandSlider.map((item, index) => (
            <div className="w-full h-[60px] md:h-[125px]  px-5 md:px-25 ">
              <Image
                key={index}
                src={item}
                alt="partner"
                width={125}
                height={125}
                className="h-full w-full"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Partner;
