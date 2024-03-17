import React from 'react';
import Image from 'next/image';

import PrimaryButton from '@/app/components/button/PrimaryButton';
import PrimarySearch from '@/app/components/search/PrimarySearch';

import logo from '../../files/images/company/logo_sm.png';
import userIcon from '../../files/images/icons/user_icon.png';

export default function MiddleHeader() {
    return (
        <div className='bg-light d-flex justify-content-center row mx-0'>
            <nav className="navbar navbar-expand-lg navbar-light py-3 col-12 col-lg-9 col-md-9 col-sm-12">
                <div className="container-fluid">
                    <Image className='mx-2' width={110} src={logo} />
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
                        <div className="navbar-nav">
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
