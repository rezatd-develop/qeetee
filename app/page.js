import 'bootstrap/dist/css/bootstrap.css';
import './files/styles/common.scss';

import Header from "./view/header/Header";
import HomePageHeroBanner from "./view/Home/HomePageHeroBanner";
import HomePageCountDownBanner from "./view/Home/HomePageCountDownBanner";
import HomePageProducts from "./view/header/HomePageProducts";
import HomePageCommercialVideo from "./view/Home/HomePageCommercialVideo";
import HomePageOfferProducts from "./view/Home/HomePageOfferProducts";
import HomePageBlogs from "./view/Home/HomePageBlogs";
import HomePageFaq from "./view/Home/HomePageFaq";

export default function Home() {
  return (
    <div className="dark-gray-background">
      <Header />
      <HomePageHeroBanner />
      <HomePageCountDownBanner />
      <HomePageProducts />
      <HomePageCommercialVideo />
      <HomePageOfferProducts />
      <HomePageBlogs />
      <HomePageFaq />
    </div>
  );
}
