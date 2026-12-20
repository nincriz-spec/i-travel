import { useEffect, useRef } from "react";

// Thin gold line at the top of the screen that fills as you read.
// It updates the bar directly (no React re-render on every scroll).
function ReadingLine() {
  const bar = useRef(null);

  useEffect(() => {
    function update() {
      const page = document.documentElement;
      const scrollable = page.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="reading-line" aria-hidden="true">
      <span ref={bar} />
    </div>
  );
}

export default ReadingLine;
