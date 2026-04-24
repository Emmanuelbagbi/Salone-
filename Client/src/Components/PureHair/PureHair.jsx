import React from "react";
import "./PureHair.css";
import modelImg from "../../assets/purehair.png";

const PureHair = () => {
  return (
    <section className="pure-hair">
      <div className="pure-hair-container">
        <div className="pure-hair-content">
          <span className="pure-hair-subtitle">ADVANCED. EFFECTIVE.</span>
          <h2 className="pure-hair-title">LASER CARE</h2>
          <button className="pure-hair-btn">BOOK NOW</button>
        </div>

        <div className="pure-hair-visual">
          <div className="video-placeholder">
            <img src={modelImg} alt="Laser Med Spa Model" />
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="info-banner">
        <div className="info-banner-track">
          {[1, 2, 3].map((i) => (
            <span key={i} className="info-banner-text">
              ADVANCED MEDICAL AESTHETICS <span className="divider">|</span> EXPERT LASER TREATMENTS <span className="divider">|</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PureHair;
