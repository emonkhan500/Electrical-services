interface HeadingProps {
  title: string;
  description: string;
}

const Heading: React.FC<HeadingProps> = ({ title, description }) => {
  return (
    <section className="scroll-fade-up">
      <div className="max-w-[615px] mx-auto text-center ">
        <h1 className="text-[30px] font-medium md:font-bold text-primary-text leading-[120%]">
          {title}
        </h1>

        <p className="text-[16px] font-normal text-primary-text leading-[119%] mt-3">
          {description}
        </p>

        <div className="w-full flex justify-center mt-3">
          <div className="w-[320px] h-1.5 bg-line rounded-full blur-[2px]" />
        </div>
      </div>
    </section>
  );
};

export default Heading;
