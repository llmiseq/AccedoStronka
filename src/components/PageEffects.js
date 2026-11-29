import { useEffect, useRef } from "react";

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export default function PageEffects({ language, paused }) {
  const progress = useRef(null);

  useEffect(() => {
    const bar = progress.current;
    const root = document.documentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector(".site-header");
    const hero = document.getElementById("hero");
    const story = document.getElementById("scenarios");
    const chapters = story ? [...story.querySelectorAll("[data-scroll-step]")] : [];
    let scrollRange = 1;
    let heroHeight = 1;
    let frame;
    let lastStep;
    function update() {
      frame = undefined;
      const fraction = clamp(window.scrollY / scrollRange);
      bar.style.transform = `scaleX(${fraction})`;
      if (hero) {
        const amount = motion.matches || paused ? 0 : clamp(window.scrollY / heroHeight);
        hero.style.setProperty("--hero-drift", `${amount * 45}px`);
        hero.style.setProperty("--hero-scale", 1 - amount * 0.08);
      }

    }

    function scheduleUpdate() {
      if (frame === undefined) frame = requestAnimationFrame(update);
    }

    function updateLayout() {
      scrollRange = Math.max(1, root.scrollHeight - window.innerHeight);
      heroHeight = Math.max(1, hero?.offsetHeight || 1);
      if (header) root.style.setProperty("--header-offset", `${header.offsetHeight + 15}px`);
      scheduleUpdate();
    }

    const reveal = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!paused && !motion.matches) entry.target.classList.add("has-revealed");
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.1 }) : null;

    document.querySelectorAll("[data-reveal]").forEach(element => reveal?.observe(element));
    const activeChapter = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      const current = chapters
        .map(target => ({ target, distance: Math.abs(target.getBoundingClientRect().top + target.offsetHeight / 2 - window.innerHeight / 2) }))
        .sort((first, second) => first.distance - second.distance)[0];
      if (!current) return;
      lastStep?.classList.remove("is-current");
      lastStep = current.target;
      lastStep.classList.add("is-current");
      const activeIndex = chapters.indexOf(lastStep);
      const progress = story.querySelector(".scenario-progress");
      if (progress && activeIndex >= 0) {
        progress.setAttribute("aria-valuenow", String(activeIndex + 1));
        progress.setAttribute("aria-valuetext", lastStep.querySelector("h3")?.textContent || "");
        progress.style.setProperty("--scenario-progress", String((activeIndex + 1) / chapters.length));
      }
    }, { rootMargin: "-45% 0px -45% 0px" }) : null;
    chapters.forEach(chapter => activeChapter?.observe(chapter));
    const resize = "ResizeObserver" in window ? new ResizeObserver(updateLayout) : null;
    resize?.observe(document.body);
    if (header) resize?.observe(header);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", updateLayout);
    motion.addEventListener("change", scheduleUpdate);
    updateLayout();

    return () => {
      cancelAnimationFrame(frame);
      reveal?.disconnect();
      activeChapter?.disconnect();
      resize?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", updateLayout);
      motion.removeEventListener("change", scheduleUpdate);
      lastStep?.classList.remove("is-current");
      story?.querySelector(".scenario-progress")?.style.removeProperty("--scenario-progress");
      root.style.removeProperty("--header-offset");
      hero?.style.removeProperty("--hero-drift");
      hero?.style.removeProperty("--hero-scale");

    };
  }, [language, paused]);

  return (
    <>
      <div className="reading-progress" aria-hidden="true" ref={progress} />
    </>
  );
}
