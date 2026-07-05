'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Down } from '@/icon';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const Faq = () => {
  const [expandedId, setExpandedId] = useState<string>('q4');
  const [faqItems, setFaqItems] = useState<FaqItem[]>([]);

  useEffect(() => {
    fetch('/json/faq.json')
      .then((response) => response.json())
      .then((data: FaqItem[]) => setFaqItems(data))
      .catch((err) => console.error('FAQ Load Error:', err));
  }, []);

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? '' : id);
  };

  return (
    <section className="mt-[52px] lg:mt-20 xl:h-[451px] ">
      <div className="wraper px-5 xl:px-[115px]">
        <div className="flex flex-col-reverse lg:flex-row gap-7.5 md:gap-12 xl:gap-[138px]">
          {/* Left Column */}
          <div className="pb-[47px] xl:pb-[39px] w-full lg:w-1/2 xl:max-w-[605px]">
            <h1 className="text-[24px] font-bold text-primary-text mb-5 leading-[121%]">
              Have Some Questions?
            </h1>

            <p className="text-[14px] font-medium text-primary-text mb-5 leading-[121.9%] mt-4.5 md:mt-0">
              The quality of the work exceeded my expectations. Every detail was
              handled with care, and the delivery was on time.
            </p>

            {/* Accordion */}
            <div className="space-y-5 md:space-y-[21px] ">
              {faqItems.slice(0, 4).map((item) => {
                const isOpen = expandedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="border border-border rounded overflow-hidden"
                  >
                    <button
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full px-5 py-3 flex items-center gap-6 justify-between bg-bg-top-header text-start"
                    >
                      <span className="text-[14px] font-medium text-white leading-[125.9%] md:leading-auto">
                        {item.question}
                      </span>

                      <Down
                        className={`transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-white' : 'text-white'
                        }`}
                      />
                    </button>

                    {/* Animate answer */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isOpen
                          ? 'max-h-96 opacity-100 py-[16px]'
                          : 'max-h-0 opacity-0 py-0'
                      } bg-white px-5 border-border`}
                    >
                      <p className="text-primary-text leading-[125%] text-[14px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (Image) */}
          <div className="lg:w-1/2 xl:w-auto flex justify-center">
            <div className="">
              <Image
                src="/faq.png"
                alt="worker"
                height={451}
                width={467}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
