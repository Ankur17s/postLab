import React, { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";

const GradientWrapper = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setCoords({ x: e.clientX, y: e.clientY });
  };

  return (
    <div onMouseMove={handleMouseMove} className="relative w-full h-full">
      {/* Background gradient layer */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-500 ease-out -z-10"
        style={{
          background: `radial-gradient(
                500px at ${coords.x}px ${coords.y}px,
                rgba(255, 215, 0, 0.5),
                rgba(255, 165, 0, 0.25) 25%,
                transparent 50%
    )`,
        }}
      />

      {/* Foreground content */}
      <Header />
      <Hero />
    </div>
  );
};

export default GradientWrapper;
