// src/components/ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop({ smooth = true }) {
  const { pathname } = useLocation();

  useEffect(() => {
    // Ensure scroll runs after route change / render
    // requestAnimationFrame helps avoid timing/layout issues
    const fn = () => {
      if (smooth && 'scrollBehavior' in document.documentElement.style) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollTo(0, 0);
      }
    };

    // run on next frame
    window.requestAnimationFrame(fn);

    // cleanup not required for window.requestAnimationFrame here
  }, [pathname, smooth]);

  return null;
}
