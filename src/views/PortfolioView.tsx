import Portfolio from '@/components/portfolio/Portfolio';
import SharedBanner from '@/components/ui/SharedBanner';

const PortfolioView = () => {
  return (
    <>
      <SharedBanner title="PORTFOLIO" />
      <Portfolio />
    </>
  );
};

export default PortfolioView;
