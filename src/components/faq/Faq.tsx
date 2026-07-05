'use client';
import { Down } from '@/icon';
import { useEffect, useState } from 'react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const Faq = () => {
  const [expandedId, setExpandedId] = useState<string>('q3');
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
    <section className="mt-[50px] md:my-20">
      <div className="wraper px-6 xl:px-30 2xl:px-[266.5px]">
        <div className="mx-auto max-w-[907px]">
          {/* Accordion */}
          <div className="space-y-5 md:space-y-[21px] ">
            {faqItems.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-border rounded overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full px-5 py-5 flex items-center gap-6 justify-between bg-bg-top-header text-start"
                  >
                    <span className="text-[15px] font-medium text-white leading-[135.9%] md:leading-auto px-3">
                      {item.question}
                    </span>

                    <Down
                      className={
                        isOpen ? 'rotate-180 text-white' : 'text-white'
                      }
                    />
                  </button>

                  
                  <div
                    className={`bg-white border-border overflow-hidden transition-all duration-500 ease-in-out 
                      ${isOpen ? 'max-h-96 py-[13.5px] pb-5' : 'max-h-0 py-0'}`}
                  >
                    <p className="text-primary-text leading-[157.143%] text-[14px] font-normal px-7.5 pt-2.5">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
