import Image from 'next/image';
import { Admin, RightArrow } from '@/icon';
import { IRecentPostCard } from '@/interface/recentpost.interface';
import Link from 'next/link';

interface RecentPostCardProps {
  post: IRecentPostCard;
}

const RecentPostCard = ({ post }: RecentPostCardProps) => {
  return (
    <div className="bg-white rounded shadow-md overflow-hidden
                   ">
      <div className="h-[220px] lg:w-[320px] xl:w-[383px] relative">
        <Image
          src={post.image || '/service/doubleworker.png'}
          alt={post.title}
          width={383}
          height={220}
          className="w-full h-full object-cover rounded-t-lg"
        />
        <div className='h-[27px] absolute bottom-0 flex w-full lg:w-[320px] xl:w-[383px]'>
          <div className='flex gap-3 justify-center items-center text-primary-text text-[14px] font-medium leading-[122%] bg-white w-[200px] 2xl:w-[265px]'>
            <Admin /> Admin
          </div>
          <div className='text-primary-text text-[14px] font-medium leading-[122%] bg-secondary-text flex-1 flex justify-center items-center'>
            11 Nov 2025
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="bg-card-bg rounded-b-lg text-start">
        <div className="py-5 px-[15px] flex flex-col gap-y-5">
          <h1 className="text-[26px] font-semibold text-secondary-text leading-[119%]">
            {post.title}
          </h1>
          <p className="text-white text-[14px] font-medium leading-[122%]">
            {post.description}
          </p>
          <Link 
            href={`/news/${post.id}`} 
            className="rounded flex justify-center items-center gap-1.5 bg-secondary-text h-11 w-[163px] text-primary-text transition-transform duration-300 hover:scale-105 hover:shadow-md"
          >
            {post.buttonText} <RightArrow />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecentPostCard;
