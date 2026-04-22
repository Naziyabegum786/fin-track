import { useState, useEffect } from "react";

export function useMediaQuery() {
  const [device, setDevice] = useState("mobile");

  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w >= 1024) setDevice("desktop");
      else if (w >= 768) setDevice("tablet");
      else setDevice("mobile");
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return device;
}
