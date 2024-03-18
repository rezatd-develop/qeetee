import 'bootstrap/dist/css/bootstrap.css';

import '../src/files/styles/common.scss'
import Header from '@/src/view/header/Header';
import HomePageHeroBanner from '@/src/view/Home/HomePageHeroBanner';
import HomePageCountDownBanner from '@/src/view/Home/HomePageCountDownBanner';
import HomePageProducts from '@/src/view/Home/HomePageProducts';
import HomePageCommercialVideo from '@/src/view/Home/HomePageCommercialVideo';
import HomePageOfferProducts from '@/src/view/Home/HomePageOfferProducts';
import HomePageBlogs from '@/src/view/Home/HomePageBlogs';
import HomePageFaq from '@/src/view/Home/HomePageFaq';
import Footer from '@/src/view/footer/Footer';



export default function Home() {
  return (
    <div className="white-background">
      <Header />
      <HomePageHeroBanner />
      <HomePageCountDownBanner />
      <HomePageProducts />
      <HomePageCommercialVideo />
      <HomePageOfferProducts />
      <HomePageBlogs />
      <HomePageFaq />
      <Footer />
    </div>
  );
}
