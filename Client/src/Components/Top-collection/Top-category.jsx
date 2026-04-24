import React from 'react';
import './Top-collection.css';


const Topcategory = () => {
  const categories = [
    {
      title: "Wigs",
      link: "#",
      className: "top-collection__card--wigs",
      image: '../../assets/red.png'
    },
    {
      title: "Bundles",
      link: "#",
      className: "top-collection__card--bundles",
      image: '../../assets/red.png'
    },
    {
      title: "Frontals",
      link: "#",
      className: "top-collection__card--frontals",
      image: '../../assets/red.png'
    },
    {
      title: "Clip-Ins",
      link: "#",
      className: "top-collection__card--clipins",
      image: '../../assets/red.png'
    }
  ];

  return (
    <section className="top-collection">
      <h2 className="top-collection__title">Top Collection</h2>
      <div className="top-collection__grid">
        {categories.map((category, index) => (
          <div 
            key={index} 
            className={`top-collection__card ${category.className}`}
            style={{ backgroundImage: `url(${category.image})` }}
          >
            <div className="top-collection__overlay"></div>
            <div className="top-collection__content">
              <h3 className="top-collection__item-title">{category.title}</h3>
              <span className="top-collection__link">SHOP NOW</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Topcategory;