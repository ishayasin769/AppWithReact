import React from 'react'
import './hero.css'
import heroImg from '../../../assets/hero-img.jpg'
import dark_arrow from '../../../assets/dark-arrow.png'

const Hero = () => {
    return (
        <div className='hero container' style={{ backgroundImage: `url(${heroImg})` }}>
            <div className="hero-text">
                <h1>Welcome to our website</h1>
                <p>
                    In our website, you can find the best products and services for your needs.
                    And we are always here to help you with any questions or concerns you may have.
                </p>

                <button className='btn'>
                    Explore More <img src={dark_arrow} alt="Dark Arrow" />
                </button>
            </div>
        </div>
    )
}

export default Hero