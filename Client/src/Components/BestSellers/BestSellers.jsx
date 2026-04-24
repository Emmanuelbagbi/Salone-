import React from "react";
import "./BestSellers.css";
import img1 from "../../assets/bestseller1.png";
import img2 from "../../assets/bestseller2.png";
import img3 from "../../assets/bestseller3.png";
import img4 from "../../assets/bestseller4.jpg";
import img5 from "../../assets/bestseller5.jpg";
import img6 from "../../assets/bestseller6.jpg";

const bestSellers = [
  {
    id: 1,
    name: "Deep Wave Curly Wig",
    price: "$150",
    image: img1,
  },
   {
    id: 4,
    name: "Indonesian Wavy",
    price: "$270",
    image: img4,
  },
  {
    id: 2,
    name: "Vietnamese Bone Straight",
    price: "$330",
    image: img2,
  },
   {
    id: 5,
    name: "Vietnamese Bone Straight",
    price: "$330",
    image: img5,
  },
  {
    id: 3,
    name: "Indonesian Wavy",
    price: "$270",
    image: img3,
  },
   {
    id: 6,
    name: "Vietnamese Bone Straight",
    price: "$330",
    image: img6,
  },
];

const BestSellers = () => {
  return (
    <section className="best-sellers">
      <div className="section-header">
        <div className="line"></div>
        <h2 className="section-title">BEST SELLERS</h2>
        <div className="line"></div>
      </div>

      <div className="best-sellers-grid">
        {bestSellers.map((item) => (
          <div key={item.id} className="best-seller-card">
            <div className="image-container">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="product-info">
              <h3 className="product-name">{item.name}</h3>
              <p className="product-price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSellers;
