import React from 'react';
import Head from 'next/head'


export default function HeadComponent() {
  return (
    <Head>
      <meta property="og:title" content="My new title" key="title" />
      <script src="https://kit.fontawesome.com/a5e33ce307.js" crossorigin="anonymous"></script>
    </Head>
  )
}
