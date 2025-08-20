import { useEffect, useRef } from "react";
import gsap from "gsap";
import Ic_ArrowDown from "../icons/ArrowDown";

const Footer = () => {
  const marqueeRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    if (marqueeRef.current) {
      const content = marqueeRef.current;
      const width = content.scrollWidth / 2; // because of duplication

      animRef.current = gsap.to(content, {
        x: -width,
        duration: 15, // adjust speed
        ease: "linear",
        repeat: -1,
        modifiers: {
          x: (x) => `${parseFloat(x) % -width}px`, // seamless loop
        },
      });
    }
  }, []);

  // Pause on hover, resume on leave
  const handleMouseEnter = () => {
    animRef.current?.pause();
  };

  const handleMouseLeave = () => {
    animRef.current?.resume();
  };

  return (
    <div className="bg-black">
      <div className="overflow-hidden bg-black py-4">
        <div
          ref={marqueeRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="flex items-center text-2xl md:text-5xl gap-6 whitespace-nowrap cursor-pointer"
        >
          {/* First copy */}
          <div className="flex items-center gap-6">
            <p className="text-white">
              Ready to Build the Future of Canadian Media? Contact Us
            </p>
            <div className="w-6 md:w-12">
              <Ic_ArrowDown />
            </div>
          </div>

          {/* Duplicate for seamless loop */}
          <div className="flex items-center gap-6">
            <p className="text-white">
              Ready to Build the Future of Canadian Media? Contact Us
            </p>
            <div className="w-6 md:w-12">
              <Ic_ArrowDown />
            </div>
          </div>
        </div>
      </div>

      <div className="flex px-14 py-16 lg:py-24 gap-10 flex-col md:flex-row md:gap-52 lg:gap-96 border-b-[0.5px]">
        <div>
          <img
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2/682786273e6c31f3343c6700_postlabs-logo-white.svg"
            loading="lazy"
            alt="Post Labs logo"
            className="w-32 h-auto opacity-100 transform translate-y-0 pt-3"
            data-animation="fadeup"
          />
        </div>
        <div className="text-white">
          <ul>
            <li
              className="underline hover:no-underline cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              About
            </li>
            <li className="underline hover:no-underline cursor-pointer">
              Contact
            </li>
            <li className="underline hover:no-underline cursor-pointer">
              Privacy Policy
            </li>
            <li className="underline hover:no-underline cursor-pointer">
              Cookie Policy
            </li>
          </ul>
          <div className="flex flex-col pt-10">
            <label className="text-2xl mb-2">Sign Up for Our Newletter</label>
            <input
              className="bg-transparent border-b-2 outline-none py-2 text-sm"
              type="text"
              placeholder="Email Address"
            />
          </div>
        </div>
      </div>

      <div className="py-6 text-[#ffffffb3] px-4 sm:px-8 flex flex-col md:flex-row  justify-between">
        <span>© 2025 Post Labs, Inc. All rights reserved.</span>
        <span>
          Designed by{" "}
          <span className="underline hover:no-underline cursor-pointer">
            HRVST.
          </span>
        </span>
      </div>
    </div>
  );
};

export default Footer;
