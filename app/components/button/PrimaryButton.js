import Image from 'next/image';
import React from 'react';

export default function PrimaryButton({ icon, iconSize, text }) {
    return (
        <button type="button" className='transparent-border-color transparent-background text-nowrap'>
            {!!icon && <Image className='mx-2' width={iconSize || 18} src={icon} />}
            <span className='font-size-750'>{text}</span>
        </button>
    )
}
