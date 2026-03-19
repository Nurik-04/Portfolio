import React from 'react';
import logo from '../images/logo.png';
// import logo2 from '../images/Notitanic.png'
import './Header.css'

const Header = () => {
  return (
    <header className='header'>
      <div className="container">
        <nav className='header__nav'>
            <div className="header__box">
                <img src={logo} alt="Notitanic" className='header__img logo' />
                {/* <img src={logo2} alt="Notitanic" className='logo' /> */}
                <h1 className='header__title'>Notitanic</h1>
            </div>
            <ul className="header__list">
                <li className="header__item"><a href="" className="header__link">Home</a></li>
                <li className="header__item"><a href="" className="header__link">About me</a></li>
                <li className="header__item"><a href="" className="header__link">Portfolio</a></li>
                <li className="header__item"><a href="" className="header__link">Contact</a></li>
            </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
