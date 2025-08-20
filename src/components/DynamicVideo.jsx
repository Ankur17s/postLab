import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DynamicVideo = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const videos = gsap.utils.toArray(".video-section");

      // Pin the container
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=" + window.innerHeight * videos.length,
        pin: true,
        scrub: true,
      });

      // Build one timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=" + window.innerHeight * videos.length,
          scrub: true,
        },
      });

      // Start with only first video visible
      gsap.set(videos, { opacity: 0 });
      gsap.set(videos[0], { opacity: 1 });

      // Calculate step spacing for each transition
      const step = 100 / (videos.length - 1);

      videos.forEach((video, i) => {
        if (i < videos.length - 1) {
          // Fade out current & fade in next at correct % of scroll
          tl.to(video, { opacity: 0, duration: 1 }, `${i * step}%`)
            .to(videos[i + 1], { opacity: 1, duration: 1 }, `${i * step}%`);

          // Sync text color change
          if (i === 0) {
            tl.to(".text-canada", { color: "#9ca3af", duration: 1 }, `${i * step}%`);
            tl.to(".text-creator", { color: "#ffffff", duration: 1 }, `${i * step}%`);
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black"
    >
      {/* Video 1 */}
      <div className="video-section absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{
            backgroundImage:
              "url('https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2%2F683a0051a4448581c2d2e587_post-labs-video-mobile-4-poster-00001.jpg')",
          }}
        >
          <source
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2%2F683a0051a4448581c2d2e587_post-labs-video-mobile-4-transcode.mp4"
            type="video/mp4"
          />
          <source
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2%2F683a0051a4448581c2d2e587_post-labs-video-mobile-4-transcode.webm"
            type="video/webm"
          />
        </video>
      </div>

      {/* Video 2 */}
      <div className="video-section absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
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

      {/* Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-30 space-y-4">
        <p className="text-canada text-6xl font-bold text-white">Canada</p>
        <p className="text-creator text-6xl font-bold text-gray-400">Creator</p>
      </div>
    </div>
  );
};

export default DynamicVideo;
