import Image from 'next/image'
import React from 'react'
import clsx from 'clsx';

export default function SecondaryPinkButton({ icon, iconSize, text, buttonClassName }) {
    return (
        <div className='d-flex'>
            <button className={clsx(buttonClassName, 'd-flex align-items-center pink-background transparent-border-color py-2 px-3 white-color font-size-750 prompt-font')} type="button">
                {!!icon && <Image className='me-3' width={iconSize || 13} src={icon} />}
                {text}
            </button>
        </div>
    )
}
