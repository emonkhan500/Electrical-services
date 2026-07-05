"use client"
import { RightBlock, Search } from '@/icon';
import Image from 'next/image';
import { useState } from "react"

const NewsDetails = () => {
   const [searchQuery, setSearchQuery] = useState("")

  const categories = ["Commercial", "Residential", "Economical"]
  const latestNews = [
    "We share what matters—right on time.",
    "Stay informed with real-time news.",
    "Stay informed with real-time news.",
  ]
  const popularNews = [
    "See the stories everyone talking about.",
    "Catch up on today's trending news.",
    "Curated based on reader interest.",
  ]

  const filteredCategories = categories.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
  const filteredLatestNews = latestNews.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
  const filteredPopularNews = popularNews.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <section className="mt-[50px] md:my-20">
      <div className="wraper px-6 xl:px-16 2xl:px-[115px] flex flex-col lg:flex-row gap-[50px] md:gap-[19px]">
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
            expectations in every project we undertake. <br /> Over the years, APIXs
            has grown into a distinguished leader in the construction industry
            by combining advanced engineering techniques with strong project
            management capabilities. We believe that successful construction
            requires more than just technical skills — it demands passion,
            responsibility, and a deep understanding of how every structure
            contributes to the community and the environment. That is why our
            team brings together highly qualified engineers, architects,
            planners, designers, and specialized professionals who share a
            common goal: to create long-lasting, high-quality infrastructure
            that stands the test of time. <br /> APIXs approaches each project with a
            commitment to excellence, beginning with detailed planning and
            ending with flawless execution. We integrate modern technology such
            as digital project tracking, smart equipment, advanced materials,
            and efficient resource management to ensure accuracy at every stage.
            From groundbreaking to handover, every process is carefully
            monitored to maintain structural safety, material quality, and
            design integrity. As a result, our clients enjoy complete peace of
            mind, knowing their project is being managed with transparency,
            dedication, and professional expertise. <br /> Our portfolio includes
            residential buildings, commercial complexes, industrial setups,
            interior development, renovation works, landscape design, and
            infrastructure enhancement projects. Every project reflects our core
            values — quality, sustainability, and reliability. Whether we are
            building a family home or a large commercial facility, APIXs ensures
            that every detail aligns with international standards and modern
            engineering practices.
          </p>
        </div>
        <div className="w-full max-w-[400px] h-full xl:max-h-[604px] bg-white border border-border px-[17px] pt-[18px] pb-[32px]">
      {/* Search Bar */}
      <div className="flex mb-8 ">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-3 py-1.5 text-sm border border-border bg-white  rounded-l"
        />
        <button className="px-2 py-1.5 bg-secondary-text border border-secondary-text rounded-r">
          <Search/>
        </button>
      </div>

      {/* Category Section */}
      <div className="mb-6.5">
        <h2 className="text-[28px] font-semibold border-b-2 border-secondary-text inline-block leading-[125%]">Category</h2>
        <div className="mt-2 ml-3">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category, index) => (
              <div key={index} className="flex gap-4 items-center py-[5.7px] border-t border-border">
                <RightBlock/>
                <span className="text-sm font-normal ">{category}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 py-2">No categories found</p>
          )}
        </div>
      </div>

      {/* Latest News Section */}
      <div className="mb-6.5">
        <h2 className="text-[28px] font-semibold border-b-2 border-secondary-text inline-block leading-[125%]">Latest News</h2>
        <div className="mt-2 ml-3">
          {filteredLatestNews.length > 0 ? (
            filteredLatestNews.map((news, index) => (
              <div key={index} className="flex gap-4 items-center py-[5.7px] border-t border-border">
                <RightBlock/>
                <span className="text-sm font-normal ">{news}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 py-2">No news found</p>
          )}
        </div>
      </div>

      {/* Popular News Section */}
      <div>
        <h2 className="text-[28px] font-semibold border-b-2 border-secondary-text inline-block leading-[125%]">Popular News</h2>
        <div className="mt-3 ml-3">
          {filteredPopularNews.length > 0 ? (
            filteredPopularNews.map((news, index) => (
              <div key={index} className="flex gap-4 items-center py-[5.7px] border-t border-border">
                <RightBlock/>
                <span className="text-sm font-normal ">{news}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 py-2">No news found</p>
          )}
        </div>
      </div>
    </div>
      </div>
    </section>
  );
};

export default NewsDetails;
