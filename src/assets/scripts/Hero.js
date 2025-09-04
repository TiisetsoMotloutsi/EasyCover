import React, { useState, useEffect } from "react";
import "../CSS/Hero.css";

const images = [
  process.env.PUBLIC_URL + "/images/Hero1.jpg",
  process.env.PUBLIC_URL + "/images/Hero2.jpg",
  process.env.PUBLIC_URL + "/images/Hero3.jpg",
  process.env.PUBLIC_URL + "/images/Hero6.jpg",
  process.env.PUBLIC_URL + "/images/Hero8.jpg",
  process.env.PUBLIC_URL + "/images/Hero9.jpg",
  process.env.PUBLIC_URL + "/images/Hero11.jpg",
  process.env.PUBLIC_URL + "/images/Hero12.jpg",
  process.env.PUBLIC_URL + "/images/Hero13.jpg",
  process.env.PUBLIC_URL + "/images/Hero14.jpg",
  process.env.PUBLIC_URL + "/images/Hero15.jpg",
  process.env.PUBLIC_URL + "/images/Hero16.jpg",
  process.env.PUBLIC_URL + "/images/Hero17.jpg",
  process.env.PUBLIC_URL + "/images/Hero18.jpg",
  process.env.PUBLIC_URL + "/images/Hero19.jpg",
  process.env.PUBLIC_URL + "/images/Hero20.jpg"
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getCoverInfo = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/pdf?id=${id}`);
      if (!res.ok) throw new Error("PDF not found");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      window.open(url, "_blank");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="hero">
      <div
        className="hero-background"
        style={{ backgroundImage: `url(${images[currentIndex]})` }}
      />
      <div className="hero-overlay" />

      <div className="hero-content fade-in-up">
        <h1>Secure Your Family’s Future</h1>
        <p>Affordable funeral cover that gives peace of mind when it matters most.</p>
        <button
          className="hero-btn"
          onClick={() => getCoverInfo("coverinfo")}
        >
          Get Covered Today
        </button>
      </div>
    </section>
  );
}
