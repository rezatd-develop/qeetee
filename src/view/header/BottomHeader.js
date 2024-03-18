import PrimaryButton from '@/src/components/button/PrimaryButton'
import React from 'react'

export default function BottomHeader() {
    return (
        <div className='bg-light d-flex justify-content-center border py-2 row mx-0'>
            <div className='col-12 col-lg-9 col-md-9 col-sm-12'>
                <PrimaryButton text='Home' textClassName='font-size-750 mx-3' />
                <PrimaryButton text='Product' textClassName='font-size-750 mx-3' />
                <PrimaryButton text='Contact' textClassName='font-size-750 mx-3' />
            </div>
        </div>
    )
}
