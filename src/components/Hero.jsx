import { useState } from "react";

const Hero = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setCoords({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative flex flex-col justify-between items-start pt-32 lg:pt-60 px-8 lg:flex-row lg:items-end overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-500 ease-out"
        style={{
          background: `radial-gradient(
            800px at ${coords.x}px ${coords.y}px, 
            rgba(255, 215, 0, 0.5),       
            rgba(255, 165, 0, 0.25) 40%, 
            transparent 80%             
          )`,
        }}
      />

      <h1
        data-speed="0.5"
        data-animation="text"
        aria-label="The Future of News Starts Here"
        className="
          text-4xl sm:text-6xl md:text-7xl lg:text-9xl xl:text-9xl 
          leading-tight tracking-tight
          max-w-[90%] md:max-w-[70%] 
          lg:text-left relative z-10
        "
      >
        The Future of News Starts Here
      </h1>

      <img
        src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2/68238111591ea94a69065212_Vector.svg"
        loading="lazy"
        alt="Down arrow"
        className="down-arrow mt-10 lg:mt-6 w-16 h-16 md:w-30 md:h-30 lg:w-32 lg:h-32 animate-[bounce_5s_ease-in-out_infinite] relative z-10"
      />
    </div>
  );
};

export default Hero;
