import React from "react";
import "./Testimonials.css";
import user1 from "../../assets/Hero (2).png";
import user2 from "../../assets/hero-img3.png";

const testimonials = [
  {
    id: 1,
    image: user1,
    text: "I've purchased wigs from many different brands over the years, but this one truly stands out. The hair is incredibly thin and blends perfectly with my skin, making the wig look like it's growing straight from my scalp! The hair is soft, full, and doesn't shed or tangle. Been wearing it for weeks and it still looks as good as day one.",
    author: "Jessica M.",
  },
  {
    id: 2,
    image: user2,
    text: "From the fast delivery to the premium packaging, everything about this brand feels professional and reliable. The products truly live up to their promise. This is now my trusted brand for wigs, hair treatments, and hair care essentials. I confidently recommend it to everyone!",
    author: "Sophia R.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2 className="testimonials-title">DON'T JUST TAKE OUR WORD FOR IT...</h2>
      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <div key={item.id} className="testimonial-card">
            <div className="testimonial-image">
              <img src={item.image} alt={item.author} />
            </div>
            <div className="testimonial-content">
              <p className="testimonial-text">{item.text}</p>
              <p className="testimonial-author">— {item.author}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
