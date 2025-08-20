import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BurningVideo = () => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { width: "50%", borderRadius: '20px' }, // initial half width
        {
          width: "100%", // expand to full width
          borderRadius: 0,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%", // when video enters view
            end: "top 20%",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <div className="w-full flex justify-center">
      <div
        ref={containerRef}
        className="overflow-hidden mx-auto rounded-none"
        style={{ width: "50%" }} 
      >
        <video
          ref={videoRef}
          className="w-full h-auto object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2%2F682e229ec192a9f049ae0b4a_post-labs-video-1-poster-00001.jpg"
        >
          <source
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2%2F682e229ec192a9f049ae0b4a_post-labs-video-1-transcode.mp4"
            type="video/mp4"
          />
          <source
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2%2F682e229ec192a9f049ae0b4a_post-labs-video-1-transcode.webm"
            type="video/webm"
          />
        </video>
      </div>
    </div>
  );
};

export default BurningVideo;
