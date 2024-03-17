import React from 'react';
import Image from 'next/image';


import coins from '../../files/images/icons/coins_icon.png';


export default function PrimarySelect() {
    return (
        <select className='text-color-border transparent-background transparent-border-color text-color'>
  <option value='as'>&f51e; All States</option>
            <option value="saab">Saab</option>
            <option value="mercedes">Mercedes</option>
            <option value="audi">Audi</option>
        </select>
    )
}
