import React, { Fragment } from "react";
import Head from "next/head";
import HomeHeroSection from "@/sections/homeSection/HomeHeroSection";
import Review from "@/sections/review/Review";
import Gallery from "@/sections/gallery/Gallery";
import AboutRR from "@/sections/aboutrr/AboutRR";
import OurMenu from "@/sections/ourMenu/OurMenu";

const Home = () => {
  return (
    <Fragment>
      <Head>
        <title>Salem RR Biryani</title>
        {/* enter seo here */}
      </Head>
      {/* <HomeHeroSection />
      <AboutRR/> */}
      <AboutRR />
      <OurMenu />
      <Gallery />
      <Review />
    </Fragment>
  );
};

export default Home;
