import React from "react";
import { ShieldCheck, Heart, Boxes, Truck } from "lucide-react";
import "./truck.css";
import hairCareImg from "../../assets/wigs.png";

const features = [
  {
    icon: ShieldCheck,
    title: "Original Product",
    desc: "We provide you money worth with nothing but original and with full guarantee",
  },
  {
    icon: Heart,
    title: "Satisfaction Guaranteed",
    desc: "Designed for comfort, quality, and confidence—because you deserve the best.",
  },
  {
    icon: Boxes,
    title: "New Arrival Daily",
    desc: "Fresh wigs, hair tools, and treatments added daily for your perfect look.",
  },
  {
    icon: Truck,
    title: "Standard Shipping",
    desc: "Reliable delivery straight to your door, every time, nationwide.",
  },
];

export default function Home() {
  return (
    <>
      {/* Features Bar */}
      <section className="features">
        <div className="features-container">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="feature-item">
                <div className="icon-box">
                  <Icon className="icon" />
                </div>
                <h4 className="feature-title">{item.title}</h4>
                <p className="feature-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hair Care Section */}
      <section className="haircare">
        <div className="haircare-container">
          <div className="haircare-image">
            <img
              src={hairCareImg}
              alt="Hair Care"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="haircare-content">
            <h2>Hair Care</h2>

            <div className="haircare-text">
              <p>
                Formulated hair and wig treatments designed to deliver beauty,
                comfort, and long-lasting results. Our wigs are crafted to look
                natural, feel lightweight, and maintain their quality over time,
                giving you confidence with every wear.
              </p>
              <p>
                Our hair tools are safe, reliable, and easy to use, helping you
                achieve smooth, stylish results at home, while our hair and wig
                treatments nourish, protect, and extend the lifespan of your hair
                and wigs. Every product is selected with performance, care, and
                customer satisfaction in mind — so you can style, treat, and
                maintain your hair with confidence every day.
              </p>
            </div>

            <button className="btn">Learn More</button>
          </div>
        </div>
      </section>
    </>
  );
}