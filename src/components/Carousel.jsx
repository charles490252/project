import React, { useState, useEffect } from "react";

const Carousel = () => {
  const images = [
    "/airforce.webp",
    "/airjordan6.webp",
    "/airmax.webp",
    "/baby-shoes-3848331_1280.jpg",
    "/casualsoftwear.webp"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCarousel, setShowCarousel] = useState(true); // NEW state for toggle

  // Autoplay
  useEffect(() => {
    if (!showCarousel) return; // stop autoplay if hidden
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length, showCarousel]);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <div>
      {/* Toggle Button */}
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <button
          className="btn btn-warning"
          onClick={() => setShowCarousel(!showCarousel)}
        >
          {showCarousel ? "Hide Carousel" : "Show Carousel"}
        </button>
      </div>

      {/* Carousel (only render if visible) */}
      {showCarousel && (
        <div
          style={{
            width: "100%",
            height: "60vh",
            maxHeight: "650px",
            margin: "0 auto",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex}`}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <button
            onClick={prevSlide}
            style={{
              position: "absolute",
              top: "50%",
              left: "10px",
              transform: "translateY(-50%)",
              padding: "10px",
              cursor: "pointer",
            }}
            className="carousel-control-prev-icon bg-warning"
          ></button>
          <button
            onClick={nextSlide}
            style={{
              position: "absolute",
              top: "50%",
              right: "10px",
              transform: "translateY(-50%)",
              padding: "10px",
              cursor: "pointer",
            }}
            className="carousel-control-next-icon bg-warning"
          ></button>
        </div>
      )}
    </div>
  );
};

export default Carousel;
