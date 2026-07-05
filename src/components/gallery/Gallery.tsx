import Image from 'next/image';

const Gallery = () => {
  const cardInfo = [
    { id: 1, image: '/service/worker3.png', title: 'Project Istambul' },
    { id: 2, image: '/service/doubleworker.png', title: 'Project Istambul' },
    { id: 3, image: '/service/singleworker.png', title: 'Project Istambul' },
    { id: 4, image: '/service/worker3.png', title: 'Project Istambul' },
    { id: 5, image: '/service/tripleworker.png', title: 'Project Istambul' },
    { id: 6, image: '/service/worker1.png', title: 'Project Istambul' },
  ];
  return (
    <section className="mt-[50px] md:my-20">
      <div className="wraper px-5 xl:px-[114.5px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7.5 xl:gap-x-[31px]">
        {cardInfo.map((card) => (
          <div
            key={card.id}
            className="relative flex flex-col items-center justify-center h-[220px] bg-white rounded"
          >
            <Image
              src={card.image}
              alt={`member${card.id}`}
              width={383}
              height={170}
              className="relative"
            />
            <div className="bg-card-bg absolute z-10 bottom-0 h-[50px] flex items-center px-5 rounded-b w-[383px] md:w-full">
              <p className="text-[16px] font-semibold leading-[122%] text-white">
                {card.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
