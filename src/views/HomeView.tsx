import Banner from '@/components/home/Banner';
import ClientSay from '@/components/home/ClientSay';
import Faq from '@/components/home/Faq';
import Gallary from '@/components/home/Gallary';
import Partner from '@/components/home/Partner';
import Portfolio from '@/components/home/Portfolio';
import Rating from '@/components/home/Rating';
import RecentPost from '@/components/home/RecentPost';
import Service from '@/components/home/Service';
import Team from '@/components/home/Team';
import WhyUs from '@/components/home/WhyUs';

const HomeView = () => {
  return (
    <>
      <Banner />
      <WhyUs />
      <Service />
      <Portfolio />
      <Team />
      <ClientSay />
      <Faq />
      <Rating />
      <Gallary />
      <RecentPost />
      <Partner />
    </>
  );
};

export default HomeView;
