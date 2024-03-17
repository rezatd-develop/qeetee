import PrimaryButton from '@/app/components/button/PrimaryButton'
import React from 'react'

export default function BottomHeader() {
    return (
        <div className='bg-light d-flex justify-content-center border py-2'>
            <div className='w-75'>
                <PrimaryButton text='Home' textClassName='font-size-750 mx-3' />
                <PrimaryButton text='Product' textClassName='font-size-750 mx-3' />
                <PrimaryButton text='Contact' textClassName='font-size-750 mx-3' />
            </div>
        </div>
    )
}
