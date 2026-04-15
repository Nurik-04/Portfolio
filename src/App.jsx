import React from 'react';
import Header from './Components/Header/Header';
import Hero from './Components/Hero/Hero';
import About from './Components/About/About';
import Portfolio from './Components/Portfolio/Portfolio';
import Footer from './Components/Footer/Footer';

import './App.css'

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
      </main>
      <Footer />
    </>
  )
}

export default App
