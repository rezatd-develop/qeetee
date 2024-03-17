import React from 'react';

import '../../files/styles/view/home/home.scss'
import bannerImage from '../../files/images/banners/main-page-shopping-benner.png';
import SecondaryPinkButton from '../button/SecondaryPinkButton';

export default function PrimaryHero() {
    return (
        <div className='home-hero-slider d-flex align-items-center' style={{ backgroundImage: `url(${bannerImage.src})` }}>
            <div className='p-2 p-lg-5 p-md-5 p-sm-2'>
                <div className='ms-3 ms-lg-5 ms-md-5 ms-sm-3'>
                    <p className='font-size-3500 white-color fw-bold home-hero-slider-title'>Welcome to<br /> Qeetee Shop</p>
                    <p className='text-color my-4'>Discover Your Perfect Beauty Essentials <br /> and Unleash Your Inner Radiance!</p>
                    <SecondaryPinkButton text='SHOP NOW' />
                </div>
            </div>
        </div>
    )
}
