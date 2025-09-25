import React from 'react'
import './Hero.css'

const Hero = () => {
  const scrollToSection = sectionId => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({behavior: 'smooth'})
    }
  }

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Lakshmi Sreekanth Mekala</h1>
            <h2>Full Stack Web Developer</h2>
            <p>
              Passionate developer skilled in building modern, responsive web
              applications using React.js, Node.js, and modern web technologies.
              Always eager to learn new technologies and take on challenging
              projects.
            </p>
            <div className="hero-buttons">
              <button
                className="btn primary"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </button>
              <button
                className="btn secondary"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <span>👨‍💻</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
