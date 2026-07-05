'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Heading from '../ui/Heading';
import { useEffect, useState } from 'react';
import RecentPostCard from '../ui/RecentPostCard';
import { IRecentPostCard} from '@/interface/recentpost.interface';



const RecentPost = () => {
  const [postData, setPostData] = useState<IRecentPostCard[]>([]);

  useEffect(() => {
    fetch('/json/recent.json')
      .then((response) => response.json())
      .then((data) => setPostData(data))
      .catch((error) => console.error('Error fetching post data:', error));
  }, []);

  return (
    <section className="mt-[50px] md:mt-10.5 md:h-[749px] bg-team-bg">
      <div className="wraper pt-9 md:pt-10 px-6 pb-[87px] md:pb-20 lg:px-2 xl:px-[114.5]">
        <Heading
          title="RECENT POSTS"
          description="Our engineers and technicians bring years of hands-on experience to deliver reliable and high-quality construction work."
        />

        <Swiper
          slidesPerView={3}
          spaceBetween={31}
          pagination={{
            dynamicBullets: true,
            clickable: true,
          }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 25 },
            1440: { slidesPerView: 3, spaceBetween: 30 },
          }}
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 2000 }}
          className="mySwiper mt-6 md:mt-9 w-full px-5 xl:px-0"
        >
          {postData.map((post) => (
            <SwiperSlide key={post.id} className="w-full">
              <RecentPostCard post={post} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default RecentPost;
