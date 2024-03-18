import React from 'react';

import PrimaryHero from '@/src/components/Hero/PrimaryHero';
import bannerImage from '../../files/images/banners/main-page-shopping-benner.png';

export default function HomePageHeroBanner() {
    return (
        <PrimaryHero bannerImage={bannerImage}
            title=<>Welcome to <br /> Qeetee Shop</>
            detail=<>Discover Your Perfect Beauty Essentials <br /> and Unleash Your Inner Radiance!</>
            buttonText='SHOW NOW' />
    )
}
