import Image from 'next/image';
import Heading from '../ui/Heading';

const skill = [
  {
    icon: "/whyus/graph.png",
    title: "Proven Performance Growth",
    description:
      "We focus on measurable results, delivering steady progress and stronger project outcomes with every step.",
  },
  {
    icon: "/whyus/task.png",
    title: "Quality-Driven Planning",
    description:
      "Our team follows a structured workflow with precise planning to ensure every detail is handled with care.",
  },
  {
    icon: "/whyus/walk.png",
    title: "Skilled & Reliable Team",
    description:
      "Experienced professionals work hand-in-hand to complete every task with accuracy, safety, and dedication.",
  },
  {
    icon: "/whyus/hill.png",
    title: "Sustainable & Smart Development",
    description:
      "We build with responsibility—creating projects that are modern, safe, and environmentally conscious.",
  },
];

const WhyUs = () => {
  return (
    <section className="mt-[50px] md:mt-20">
      <div className="wraper">
        <Heading
          title="WHY CHOOSE US"
          description="Our engineers and technicians bring years of hands-on experience to deliver reliable and high-quality construction work."
        />

        <div className="mt-9.5 flex flex-col-reverse lg:flex-row">
          {/* Left Section */}
          <div
            className="relative bg-cover bg-center w-full lg:w-1/2 h-[600px] md:h-[550px] lg:h-[600px] pb-10 lg:pb-0"
            style={{
              backgroundImage:
                "linear-gradient(270deg, #192D3F 0%, rgba(0, 0, 28, 0.60) 87.15%), url('/whyus/whyusbg.png')",
            }}
          >
            <div className="relative z-10 flex flex-col gap-y-[34px] md:gap-y-5 xl:gap-y-[50px] items-center mt-9 md:mt-[59px] h-full text-white pl-5 md:pl-[50px] xl:pl-[115px] pr-5 md:pr-[50px]">

              {skill.map((item, index) => (
                <div key={index} className="flex gap-5">
                  <div className="border border-secondary-text p-[7px] w-17 md:w-13 h-10 flex items-center justify-center">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={25}
                      height={25}
                    />
                  </div>

                  <div>
                    <p className="text-[24px] text-secondary-text font-semibold leading-[121%]">
                      {item.title}
                    </p>
                    <p className="text-[14px] text-white font-medium leading-[120%] mt-5">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>

          {/* Right Section */}
          <div className="w-full h-[250px] lg:h-[600px] lg:w-1/2">
            <Image
              src="/whyus/whyus.png"
              alt="Why us image"
              width={1000}
              height={1000}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
