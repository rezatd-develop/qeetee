import React from 'react';
import Image from 'next/image';

import PrimaryButton from '@/app/components/button/PrimaryButton';
import PrimarySearch from '@/app/components/search/PrimarySearch';

import logo from '../../files/images/company/logo_sm.png';
import userIcon from '../../files/images/icons/user_icon.png';
import bagIcon from '../../files/images/icons/bag_icon.png';

export default function MiddleHeader() {
    return (
        <div className='bg-light d-flex justify-content-center'>
            <nav class="navbar navbar-expand-lg navbar-light py-3 w-75">
                <div class="container-fluid">
                    <Image className='mx-2' width={110} src={logo} />
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
                        <div class="navbar-nav">
                            <PrimarySearch placeHolder='Search For Products And Brands' />
                            <PrimaryButton icon={userIcon} textClassName='font-size-750' text='Log in / Sign Up' />
                            <PrimaryButton icon={userIcon} textClassName='font-size-750' text='My bag' />
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}
