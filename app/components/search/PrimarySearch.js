import React from 'react'

export default function PrimarySearch({ placeHolder }) {
    return (
        <input className="form-control me-2 font-size-875" type="search" placeholder={placeHolder} aria-label="Search" />
    )
}
