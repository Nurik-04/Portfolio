import React from "react";
// import { SiHtml5 } from "react-icons/si";

// IMGES
// import body from '../images/body__img.png';
// import emoji from '../images/emoji.png';
import './Hero.css'

const Hero = () => {
  return (
    <main className="hero">
      <div className="container">
        <div className="hero__container">
          <span className="hero__subtitle">Hello</span>
          <h1 className="hero__title">I’m Nurdaulet Alpisbayev</h1>
          <p className="hero__text">
            I've been doing front-end development for a year now. Do you need a
            website design, or maybe a turnkey website? Then contact me
          </p>
        </div>
        {/* <div className="hero__img__box">
          <div className="hero__efekt__box">
            <div><SiHtml5 /></div>
            <div><SiHtml5 /></div>
            <div><SiHtml5 /></div>
          </div>
          <img src={body} alt="" className="hero__img__one" />
          <img src={emoji} alt="" className="hero__img__two" />
        </div> */}
      </div>
    </main>
  );
};

export default Hero;
