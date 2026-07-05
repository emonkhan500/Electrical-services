import News from '@/components/news/News';
import SharedBanner from '@/components/ui/SharedBanner';

const NewsView = () => {
  return (
    <>
      <SharedBanner title="NEWS" />
      <News/>
    </>
  );
};

export default NewsView;
