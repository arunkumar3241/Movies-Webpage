import React, { useState, useEffect } from "react";
import "./Carousel.css";

import pic1 from "./assets/img1.jpg";
import pic2 from "./assets/img2.jpg";
import pic3 from "./assets/img3.jpg";
import pic4 from "./assets/img4.jpg";
import pic5 from "./assets/img5.jpg";

function Carousel() {
  const slides = [
    { img: pic1, title: "Superman"  },
    { img: pic2, title: "Avatar" },
    { img: pic3, title: "Fantastic Four" },
    { img: pic4, title: "The Boys" },
    { img: pic5, title: "IT" },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="slider">
      <div
        className="slides"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((item, i) => (
          <div className="slide" key={i}>
            <img src={item.img} alt={item.title} />

            {/* ✅ TEXT OVER IMAGE */}
            <div className="movie-name">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
