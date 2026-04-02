import React,{Fragment} from 'react'
import Head from 'next/head'
import AboutHeroSection from '@/sections/aboutSection/AboutHeroSection'

const About = () => {
  return (
    <Fragment>
      <Head>
        <title>About - Boiler Code</title>
        {/* enter seo here */}
      </Head>
      <AboutHeroSection/>
    </Fragment>
  )
}

export default About