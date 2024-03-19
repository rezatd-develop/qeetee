import Image from 'next/image'
import React from 'react'

export default function OutlineButton({ icon, iconSize, text }) {
    return (
        <div className='d-flex'>
            <button className='d-flex align-items-center white-background pink-color py-2 px-3 font-size-750 pink-border prompt-font' type="button">
                {!!icon && <Image className='me-3' width={iconSize || 13} src={icon} />}
                {text}
            </button>
        </div>
    )
}
