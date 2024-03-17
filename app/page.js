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
      {/* <HeadComponent /> */}
      <Header />
    </div>
  );
}
