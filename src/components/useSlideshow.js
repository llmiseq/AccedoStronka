import { useEffect, useRef, useState } from "react";

export default function useSlideshow(count, opened) {
  const container = useRef(null);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState(!document.hidden);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    const visibility = () => setActive(!document.hidden);
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (container.current) observer.observe(container.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || !active || !(opened ?? visible)) return;
    const timer = window.setTimeout(() => setCurrent((current + 1) % count), 6500);
    return () => window.clearTimeout(timer);
  }, [active, count, current, opened, playing, visible]);

  return {
    container, current, setCurrent, playing,
    toggle: () => setPlaying(value => !value),
    advance: offset => setCurrent(index => (index + offset + count) % count),
  };
}
