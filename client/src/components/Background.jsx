import { useEffect, useRef } from "react";

/**
 * Fixed full-page backdrop: perspective grid floor, drifting glow blobs,
 * a cursor spotlight and film grain. Pure CSS + one pointer listener
 * (no React re-renders on mouse move).
 */
function Background() {
  const spot = useRef(null);

  useEffect(() => {
    const el = spot.current;
    if (!el) return;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;

    const paint = () => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      raf = 0;
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-blob bg-blob-1" />
      <div className="bg-blob bg-blob-2" />
      <div className="bg-blob bg-blob-3" />
      <div className="bg-floor">
        <div className="bg-floor-grid" />
      </div>
      <div className="bg-spot" ref={spot} />
      <div className="bg-noise" />
    </div>
  );
}

export default Background;
