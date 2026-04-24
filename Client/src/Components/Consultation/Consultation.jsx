import React from "react";
import "./Consultation.css";
import modelImg from "../../assets/consultant.png";

const Consultation = () => {
  return (
    <section className="consultation">
      <div className="consultation-container">
        <div className="consultation-image">
          <img src={modelImg} alt="Consultation Model" />
        </div>

        <div className="consultation-form-container">
          <div className="form-header">
            <h2>BOOK CONSULTATION</h2>
            <p>Schedule a session with our team and get guidance tailored to your needs.</p>
          </div>

          <form className="consultation-form">
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Example" />
              </div>
              <div className="form-group">
                <label>Treatments</label>
                <select defaultValue="">
                  <option value="" disabled>Select treatment</option>
                  <option value="dermal-fillers">Dermal Fillers</option>
                  <option value="weight-loss">Weight Loss Injections</option>
                  <option value="anti-wrinkle">Anti-wrinkle Injections</option>
                  <option value="laser-treatment">Laser Treatment</option>
                  <option value="medical-aesthetics">Medical Aesthetics</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" placeholder="09092220005" />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" />
              </div>
            </div>

            <div className="form-footer">
              <div className="checkbox-group">
                <input type="checkbox" id="reminder" />
                <label htmlFor="reminder">I want to receive reminder and update concerning my booking</label>
              </div>
              <button type="submit" className="confirm-btn">Confirm</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Consultation;
