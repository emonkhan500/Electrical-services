import { RightBlock } from '@/icon';
import Image from 'next/image';

const PortfolioDetails = () => {
  const services = [
    'Business Work 1',
    'Business Work 2',
    'Corporate Work 1',
    'Corporate Work 2',
    'Corporate Work 3',
    'Engineering Work 1',
    'Engineering Work 2',
    'Engineering Work 3',
    'Consulting Work 1',
  ];
  const clientData = {
    name: 'John Sina',
    company: 'Goat Warrior',
    startDate: '20/09/2025',
    endDate: '12/12/2024',
    cost: '$56000',
    website: 'http://goatwarrior/mswflrkw kjc_v',
  };

  return (
    <section className="mt-[50px] md:my-20">
      <div className="wraper px-6 xl:px-[115px] flex flex-col lg:flex-row gap-[50px] md:gap-[19px]">
        <div className="flex flex-col gap-7.5 ">
          <div className="h-full xl:h-[604px] w-full xl:w-[791px]">
            <Image
              src="/service/doubleworker.png"
              height={604}
              width={791}
              alt="worker"
              className="w-full h-full object-center object-cover"
            />
          </div>
          <p className="text-[14px] font-normal leading-[157.143%] w-full xl:w-[791px]">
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
          <div className="w-full lg:w-[650px] xl:w-[791px] mt-2">
            <div className="border-2 border-border">
              {/* Table Rows */}
              <div className="flex border-b-2 border-border">
                <div className="w-1/2 px-6 py-3 bg-white font-semibold  border-r border-border">
                  Client Name
                </div>
                <div className="w-1/2 px-6 py-3">{clientData.name}</div>
              </div>

              <div className="flex border-b-2 border-border">
                <div className="w-1/2 px-5 py-3 bg-white font-semibold  border-r border-border">
                  Client Company
                </div>
                <div className="w-1/2 px-5 py-3">{clientData.company}</div>
              </div>

              <div className="flex border-b-2 border-border">
                <div className="w-1/2 px-5 py-3 bg-white font-semibold  border-r border-border">
                  Project Start Date
                </div>
                <div className="w-1/2 px-5 py-3">{clientData.startDate}</div>
              </div>

              <div className="flex border-b-2 border-border">
                <div className="w-1/2 px-5 py-3 bg-white font-semibold  border-r border-border">
                  Project End Date
                </div>
                <div className="w-1/2 px-5 py-3">{clientData.endDate}</div>
              </div>

              <div className="flex border-b-2 border-border">
                <div className="w-1/2 px-5 py-3 bg-white font-semibold  border-r border-border">
                  Project Cost
                </div>
                <div className="w-1/2 px-5 py-3">{clientData.cost}</div>
              </div>

              <div className="flex">
                <div className="w-1/2 px-5 py-3 bg-white font-semibold  border-r border-border">
                  Project Website
                </div>
                <div className="w-1/2 px-5 py-3 overflow-x-auto">
                  {clientData.website}
                </div>
              </div>
            </div>

            {/* Client Comment Section */}
            <div className="mt-[50px] md:mt-10">
              <h2 className="text-[28px] font-semibold border-b-2 border-secondary-text inline-block leading-[125%]">
                Client Comment
              </h2>
              {/* Comment Content */}
              <div className="p-8 bg-white  border-2 border-border mt-[14px]">
                <p className=" text-sm leading-[125%] ">
                  “Working with APIXs was an excellent experience. Their team
                  maintained clear communication, delivered on time, and ensured
                  top-quality construction at every stage. The level of
                  professionalism and dedication they showed truly impressed
                  us.”
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* 2nd div */}
        <div className="w-[400px] text-primary-text border border-border h-auto py-3 px-4.5 max-h-[374px] overflow-hidden">
          <h2 className="text-[28px] font-semibold border-b-2 border-secondary-text inline-block leading-[125%]">
            Projects
          </h2>

          <div className="mt-2.5 ml-2">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex gap-4.5 items-center py-[5.7px] border-t border-border  "
              >
                <RightBlock />
                <span className=" text-sm font-normal ">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioDetails;
