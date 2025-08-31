import React from 'react'
import AboutUs from '../components/AboutUs'
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export default function About() {
  return (
    <>
       <Nav />
    <div className=" text-white">
        <AboutUs />
    </div>
    <Footer />
    </>
  )
}
