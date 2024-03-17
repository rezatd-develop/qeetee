import clsx from 'clsx';
import Image from 'next/image';
import React from 'react';

export default function PrimaryButton({ icon, iconSize, text, buttonClassName, textClassName }) {
    return (
        <button type="button" className={clsx('transparent-border-color transparent-background text-nowrap', buttonClassName)}>
            {!!icon && <Image className='mx-2' width={iconSize || 18} src={icon} />}
            <span className={textClassName}>{text}</span>
        </button>
    )
}
