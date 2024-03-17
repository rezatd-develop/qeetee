import React from 'react';
import Image from 'next/image';

import logo from '../../files/images/company/logo_sm.png';

export default function TopFooter() {
    return (
        <div className='d-flex justify-content-center pb-4 pt-5'>
            <Image src={logo} width={140} />
        </div>
    )
}
