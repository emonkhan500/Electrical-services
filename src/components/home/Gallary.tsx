import Image from 'next/image';
import Heading from '../ui/Heading';

const cardInfo = [
  { id: 1, image: '/service/worker3.png', title: 'Project Istambul' },
  { id: 2, image: '/service/doubleworker.png', title: 'Project Istambul' },
  { id: 3, image: '/service/singleworker.png', title: 'Project Istambul' },
  { id: 4, image: '/service/worker3.png', title: 'Project Istambul' },
  { id: 5, image: '/service/tripleworker.png', title: 'Project Istambul' },
  { id: 6, image: '/service/worker1.png', title: 'Project Istambul' },
];

const Gallary = () => {
  return (
    <section className="mt-13 md:mt-20">
      <div className="wraper px-5 xl:px-[114.5px] ">
        <Heading
          title="PHOTO GALLERY"
          description="Our engineers and technicians bring years of hands-on experience to deliver reliable and high-quality construction work."
        />
        <div className="mt-7 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7.5 xl:gap-x-[31px]">
          {cardInfo.map((card) => (
            <div
              key={card.id}
              className="group relative flex flex-col items-center justify-center h-[220px] bg-white rounded
               t"
            >
              <Image
                src={card.image}
                alt={`member${card.id}`}
                width={383}
                height={170}
                className="relative rounded-t transition-transform duration-300 ease-in-out
               hover:scale-105 hover:shadow-lg hover:border hover:border-secondary-text"
              />
              <div className="bg-card-bg absolute z-10 bottom-0 h-[50px] flex items-center px-5 rounded-b w-[383px] md:w-full">
                <p className="text-[16px] font-semibold leading-[122%] text-white group-hover:text-secondary-text transition-colors duration-300">
                  {card.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallary;
