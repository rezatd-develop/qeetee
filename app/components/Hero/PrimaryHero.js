"use client"

import React from 'react';
import clsx from 'clsx';

import '../../files/styles/view/home/home.scss'
import SecondaryPinkButton from '../button/SecondaryPinkButton';
import { isMobileDevice } from '@/app/helper/CommonHelper';

export default function PrimaryHero({ bannerImage, title, detail, buttonText }) {
    return (
        <div className='home-hero-slider d-flex align-items-center' style={{ backgroundImage: `url(${bannerImage.src})` }}>
            <div className='p-2 p-lg-5 p-md-5 p-sm-2'>
                <div className='ms-3 ms-lg-5 ms-md-5 ms-sm-3'>
                    <p className={clsx(!!isMobileDevice() ? 'font-size-2000 lh-sm' : 'font-size-3500', 'white-color fw-bold home-hero-slider-title')}>{title}</p>
                    <p className='text-color my-4'>{detail}</p>
                    <SecondaryPinkButton text={buttonText} />
                </div>
            </div>
        </div>
    )
}
