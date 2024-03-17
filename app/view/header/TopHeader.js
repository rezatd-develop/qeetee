"use client"

import Image from 'next/image';
import React from 'react';
//icons
import facebook from '../../files/images/icons/facebook_icon.png';
import twitter from '../../files/images/icons/twitter_icon.png';
import instagram from '../../files/images/icons/instagram_icon.png';
import location from '../../files/images/icons/location_icon.png';
import coins from '../../files/images/icons/coins_icon.png'
//elements
import divider from '../../files/images/elements/divider_line.png'
import PrimarySelect from '@/app/components/select/PrimarySelect';


export default function TopHeader() {
    return (
        <div className='d-flex justify-content-center py-3 align-items-center font-size-750'>
            <div className='d-flex justify-content-between w-75'>
                <div className='d-none d-lg-flex d-md-flex d-sm-none align-items-center '>
                    <div className='d-flex align-items-center mx-3'>
                        <Image className='mx-2' width={7} src={facebook} />
                        <Image className='mx-2' width={12} src={twitter} />
                        <Image className='mx-2' width={12} src={instagram} />
                    </div>
                    <Image className='mx-1' src={divider} />
                    <div className='d-flex align-items-center'>
                        <Image className='mx-2' width={12} src={location} />

                        <div className='text-color'>123 Anywhere Street, Anytown USA</div>
                    </div>
                </div>

                <div className='d-flex align-items-center '>
                    <div>
                        <PrimarySelect options={['Pounds', 'Dollar']} />
                    </div>
                    <Image className='mx-1' src={divider} />
                    <div>
                        <PrimarySelect options={['English', 'Persian']} />
                    </div>
                </div>
            </div>
        </div>
    )
}
