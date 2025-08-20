import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type"; // npm install split-type

gsap.registerPlugin(ScrollTrigger);

const FadeFont = () => {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    // Split text into characters
    const split = new SplitType(textRef.current, { types: "chars" });

    gsap.set(split.chars, { color: "#9ca3af" }); // gray-400 initially

    gsap.to(split.chars, {
      color: "#111827", // gray-900 (dark text)
      stagger: 0.03, // sequential animation
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%", // when text enters viewport
        end: "bottom 40%",
        scrub: true,
      },
    });

    return () => {
      split.revert();
    };
  }, []);

  return (
    <div className="mx-2 sm:mx-10 md:mx-16 lg:mx-40 px-4 sm:px-10 md:px-16 lg:px-56 py-36 lg:py-64">
      <p
        ref={textRef}
        className="text-xl sm:text-3xl md:text-4xl lg:text-5xl lg:leading-tight text-center"
      >
        Post Labs is rethinking how digital media works for Canadians. Our
        mission is simple: make journalism profitable, sustainable, and trusted
        – built for Canadians, by Canadians.
      </p>
    </div>
  );
};

export default FadeFont;
