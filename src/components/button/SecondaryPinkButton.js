import Image from 'next/image'
import React from 'react'

export default function SecondaryPinkButton({ icon, iconSize, text }) {
    return (
        <div className='d-flex'>
            <button className='d-flex align-items-center pink-background transparent-border-color py-2 px-3 white-color rounded font-size-750 prompt-font' type="button">
                {!!icon && <Image className='me-3' width={iconSize || 13} src={icon} />}
                {text}
            </button>
        </div>
    )
}
