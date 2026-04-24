import React, { useState, useEffect } from "react";
import "./Hero.css";
import HeroImg from "../../assets/hero-img.png";
import HeroImg2 from "../../assets/hero-img3 (2).png";
import HeroImg3 from "../../assets/hero-img2.png";

const slides = [
  {
    subtitle: "Experience The Glow",
    title: "Medical Aesthetics & Laser Treatments For Radiance",
    buttonText: "BOOK NOW",
    image: HeroImg,
    bgColor: "#E0CDBC"
  },
  {
    subtitle: "Premium Skin Care",
    title: "Advanced Dermal Fillers & Weight Loss Solutions",
    buttonText: "EXPLORE SERVICES",
    image: HeroImg2,
    bgColor: "#E0CDBC"
  },
  {
    subtitle: "Expert Consultations",
    title: "Transform Your Confidence With Professional Care",
    buttonText: "START JOURNEY",
    image: HeroImg3,
    bgColor: "#E0CDBC"
  }
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // We use a state to hold the interval reference so we can clear it
  // on hover, or we can use a ref. Since we want to clear and restart
  // without re-rendering unnecessarily, a regular variable inside the component
  // won't persist across renders correctly for event handlers.
  // We'll use useEffect with cleanup.
  
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(slideInterval);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const showSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-slider">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? "active" : ""}`}
              style={{ backgroundColor: slide.bgColor }}
            >
              <div className="hero-container">
                <div className="hero-content">
                  <span className="hero-subtitle">{slide.subtitle}</span>

                  <h1 className="hero-title">{slide.title}</h1>

                  <button className="hero-btn">
                    <span>{slide.buttonText}</span>
                  </button>
                </div>
                
                <div className="hero-image">
                  <img src={slide.image} alt="Hero Model" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-controls">
          <button className="hero-arrow hero-arrow-prev" onClick={prevSlide}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          <div className="hero-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`hero-dot ${index === currentSlide ? "active" : ""}`}
                onClick={() => showSlide(index)}
              ></button>
            ))}
          </div>

          <button className="hero-arrow hero-arrow-next" onClick={nextSlide}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="marquee">
        <div className="marquee-track">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <span key={i} className="marquee-text">
              LASER MED SPA PORT HARCOURT 
              <span className="divider">|</span> 
              MEDICAL AESTHETICS & LASER TREATMENTS
              <span className="divider">|</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

export default Hero;