'use client';
import { IRecentPostCard } from '@/interface/recentpost.interface';
import { useEffect, useState } from 'react';
import RecentPostCard from '../ui/RecentPostCard';

const News = () => {
  const [postData, setPostData] = useState<IRecentPostCard[]>([]);

  useEffect(() => {
    fetch('/json/recent.json')
      .then((response) => response.json())
      .then((data) => setPostData(data))
      .catch((error) => console.error('Error fetching post data:', error));
  }, []);
  return (
    <section className='mt-[50px] md:my-18'>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 wraper px-6 xl:px-[114.5px] gap-y-6.5 gap-x-5 xl:gap-x-[31px]">
        {postData.map((post) => (
          <RecentPostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};

export default News;
