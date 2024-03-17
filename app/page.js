import Image from "next/image";
import styles from "./page.module.css";
import Header from "./view/header/Header";
import 'bootstrap/dist/css/bootstrap.css';
import './files/styles/common.scss';
import HeadComponent from "./components/head/HeadComponent";
import Head from 'next/head'

export default function Home() {
  return (
    <div className="dark-gray-background">
      <Head>
        <meta property="og:title" content="My new title" key="title" />
        <script src="https://kit.fontawesome.com/a5e33ce307.js" crossorigin="anonymous"></script>
      </Head>
      {/* <HeadComponent /> */}
      <Header />
      <i class="fa-solid fa-money-bill"></i>
    </div>
  );
}
