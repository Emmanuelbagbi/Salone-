import React from 'react'
import Nav from '../../Components/Nav/Nav';
import Hero from '../../Components/Hero/Hero';
import Topcategory from '../../Components/Top-collection/Top-category';
import PureHair from '../../Components/PureHair/PureHair';
import BestSellers from '../../Components/BestSellers/BestSellers';
import Testimonials from '../../Components/Testimonials/Testimonials';
import Consultation from '../../Components/Consultation/Consultation';
import Footer from '../../Components/Footer/Footer';
import Truck from '../../Components/truck/truck'

function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Topcategory />
      <Truck /> 
      <BestSellers />
      <PureHair />
      <Testimonials />
      <Consultation />
      <Footer />
    </>
  )
}

export default Home