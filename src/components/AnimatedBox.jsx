import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

const AnimatedBox = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      if (!container) return;

      const boxes = gsap.utils.toArray(".box");

      // 1) Start hidden to avoid layout flash, then show after we set initial state
      gsap.set(container, { opacity: 0 });

      // Helper: put all boxes at center (no animation)
      const setCentered = () => {
        boxes.forEach((box) => {
          gsap.set(box, {
            position: "absolute",
            top: "50%",
            left: "50%",
            xPercent: -50,
            yPercent: -50,
            // slight scale looks nicer; remove if not desired
            scale: 0.98,
          });
        });
      };

      // Helper: animate from CENTER -> GRID
      const toGrid = () => {
        const centerState = Flip.getState(boxes); // record current (centered)
        // Clear inline styles so they fall back into the grid flow
        gsap.set(boxes, { clearProps: "all" });
        Flip.from(centerState, {
          duration: 0.9,
          ease: "power3.inOut",
          stagger: 0.12,
        });
      };

      // Helper: animate from GRID -> CENTER
      const toCenter = () => {
        const gridState = Flip.getState(boxes); // record current (grid)
        setCentered(); // move to centered layout
        Flip.from(gridState, {
          duration: 0.9,
          ease: "power3.inOut",
          stagger: 0.12,
        });
      };

      // Initial: set centered (no anim) and reveal
      setCentered();
      gsap.set(container, { opacity: 1 });

      // 2) Scroll triggers
      const st = ScrollTrigger.create({
        trigger: container,
        start: "top 85%",   // when section comes into view
        end: "top 10%",     // not used for callbacks, but keeps range reasonable
        onEnter: toGrid,    // scrolling down into section → center -> grid
        onEnterBack: toGrid, // coming back from below → ensure grid again
        onLeaveBack: toCenter, // scrolling above start → grid -> center
        // NOTE: do NOT use scrub with Flip here to avoid flicker
      });

      // Re-center correctly on resize / refresh
      const onRefresh = () => {
        // If we’re above the start line, keep centered; otherwise keep grid
        if (ScrollTrigger.isScrolling() || st.isActive) {
          // leave as-is
        } else {
          // If page loads above the trigger start → center them
          if (ScrollTrigger.positionInViewport(container, "top") > 0.85) {
            gsap.set(boxes, { clearProps: "all" });
            setCentered();
          }
        }
      };
      ScrollTrigger.addEventListener("refreshInit", onRefresh);
      ScrollTrigger.refresh();

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", onRefresh);
        st.kill();
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[120vh] flex items-center justify-center transition-opacity"
      style={{ opacity: 0 }} // hidden until GSAP sets up
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16  py-28 relative w-full max-w-7xl">
        {/* Card 1 */}
        <div className="box flex flex-col justify-between bg-black rounded-[34px] p-8 min-h-[380px]">
          <img
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2/68239a34145625a862ba3d54_icon-1.svg"
            alt="card icon"
            className="w-16"
          />
          <div>
            <div className="text-white mt-4 text-3xl font-normal">Empowering</div>
            <div className="text-white text-3xl font-normal">Creators.</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="box flex flex-col justify-between bg-black rounded-[34px] p-8 min-h-[380px]">
          <img
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2/68239b7ac5ddc2008b2da9b7_icon-2.svg"
            alt="card icon"
            className="w-16"
          />
          <div>
            <div className="text-white mt-4 text-3xl font-normal">Transforming</div>
            <div className="text-white text-3xl font-normal">Publishing.</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="box flex flex-col justify-between bg-black rounded-[34px] p-8 min-h-[380px]">
          <img
            src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2/68239b7ab5708009ef8f649e_icon-3.svg"
            alt="card icon"
            className="w-16"
          />
          <div>
            <div className="text-white mt-4 text-3xl font-normal">Reclaiming</div>
            <div className="text-white text-3xl font-normal">Canadian Media.</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnimatedBox;
