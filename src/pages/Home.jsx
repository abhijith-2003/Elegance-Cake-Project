import React from 'react'
import Header from '../components/Home/Desktop/Header'
import Hero from '../components/Home/Desktop/Hero'
import Features from '../components/Home/Desktop/Features'
import Categories from '../components/Home/Desktop/Categories'
import FeaturedCreations from '../components/Home/Desktop/FeaturedCreations'
import BespokeService from '../components/Home/Desktop/BespokeService'
import Testimonials from '../components/Home/Desktop/Testimonials'
import Newsletter from '../components/Home/Desktop/Newsletter'
import Footer from '../components/Home/Desktop/Footer'
import MobileAppView from '../components/Home/Mobile/MobileAppView'

const Home = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-secondary">
      <Header onNavigate={onNavigate} />
      
      {/* Desktop Landing Page - Hidden on Mobile */}
      <main className="hidden md:block">
        <Hero onNavigate={onNavigate} />
        <Features />
        <Categories onNavigate={onNavigate} />
        <FeaturedCreations onNavigate={onNavigate} />
        <BespokeService />
        <Testimonials />
        <Newsletter />
        <Footer />
      </main>

      {/* Mobile App Interface - Visible on Mobile Only */}
      <MobileAppView />
    </div>
  )
}

export default Home