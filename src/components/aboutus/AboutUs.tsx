import Image from 'next/image';

const AboutUs = () => {
  return (
    <section className="mt-[50px] md:my-20 text-primary-text">
      {/* 1st section */}
      <div className="flex flex-col lg:flex-row gap-7.5 lg:gap-3.5 wraper px-6 xl:px-[115px]">
        <div className="w-full xl:w-[597px]">
          <h1 className="text-[26px] md:text-[46px] leading-[125%] font-medium mb-4.5">
            ABOUT US
          </h1>
          <p className="text-[14px] leading-[157.143%] font-medium">
            APIXs is a forward-thinking construction and engineering company
            dedicated to building strong, safe, and sustainable structures
            across Bangladesh and beyond. Over the years, we have earned a
            reputation for delivering projects that meet the highest standards
            of quality, functionality, and aesthetic excellence. Our approach is
            driven by innovation, modern engineering methods, and a deep
            understanding of our clients’ needs.
          </p>
          <p className="text-[14px] leading-[157.143%] font-medium mt-5.5">
            At APIXs, we believe that every project is an opportunity to create
            something meaningful whether it’s a residential home, commercial
            facility, or large-scale industrial development. Our team consists
            highly experienced engineers, architects, planners, and field
            experts who bring diverse knowledge and unmatched dedication to
            every stage of the project. From conceptual planning and
            architectural design to material selection, construction execution,
            and final finishing, we ensure flawless attention to detail.
          </p>
        </div>
        <div className="w-auto xl:max-w-[599px] h-auto xl:max-h-[450px]">
          <Image
            src="/handshake.png"
            alt="aboutus"
            width={599}
            height={450}
            className="w-full h-full"
          />
        </div>
      </div>
      {/* 2nd section */}
      <div className="bg-team-bg mt-[50px] md:mt-20 ">
        <div className="wraper flex flex-col lg:flex-row gap-[50px] lg:gap-3.5 px-6 xl:px-[115px] py-10">
          <div className="text-center w-full xl:w-[597px]">
            <h1 className="text-[26px] md:text-[46px] leading-[125%] font-medium ">
              MISSION
            </h1>
            <p className="text-[14px] leading-[157.143%] font-medium mt-5">
              The mission of APIXs is to deliver top-quality construction
              solutions with a focus on modern technology, skilled expertise,
              and client-centered service. We aim to complete each project with
              excellence, ensuring safety, durability, and long-term value.
              Through clear communication, timely delivery, and consistent
              quality, APIXs strives to be the most reliable partner for
              building tomorrow’s infrastructure.
            </p>
          </div>
          <div className="text-center w-auto xl:max-w-[599px]">
            <h1 className="text-[26px] md:text-[46px] leading-[125%] font-medium ">
              VISION
            </h1>
            <p className="text-[14px] leading-[157.143%] font-medium mt-5">
              The vision of APIXs is to become a leading construction company
              recognized for innovation, sustainability, and world-class
              engineering standards. We aim to develop future-ready structures
              that uplift communities and inspire progress. By adopting advanced
              technologies, eco-friendly practices, and global construction
              expertise, APIXs seeks to set new benchmarks in the industry and
              contribute to a stronger, more sustainable future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
