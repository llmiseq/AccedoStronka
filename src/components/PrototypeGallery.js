import { useRef, useState } from "react";

const frames = [
  { name: "vr-headset", src: "gallery/vr-headset.webp" },
  { name: "vr-classroom", src: "gallery/vr-classroom.webp" },
  { name: "vr-exercise", src: "gallery/vr-exercise.webp" },
  { name: "prototype-editor", src: "gallery/prototype-editor.webp" },
  { name: "scene-layout", src: "gallery/scene-layout.webp" },
  { name: "classroom-scene", src: "gallery/classroom-scene.webp" },
  { name: "classroom-support", src: "gallery/classroom-support.jpg" },
  { name: "film-headset", src: "accedo-film-poster.jpg" },
];

export default function PrototypeGallery({ assets, labels, experience }) {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const [current, setCurrent] = useState(0);
  const [visited, setVisited] = useState(false);
  const frameUrl = index => `${assets}${frames[index].src}`;
  const advance = offset => setCurrent(index => (index + offset + frames.length) % frames.length);

  function open(event, index) {
    setVisited(true);
    trigger.current = event.currentTarget;
    setCurrent(index);
    dialog.current.showModal();
  }

  function handleKeys(event) {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = document.documentElement.dir === "rtl" ? -1 : 1;
    advance((event.key === "ArrowRight" ? 1 : -1) * direction);
  }

  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-title">
      <div className="wrap">
        <h2 id="gallery-title" data-reveal>{labels.gallery}</h2>
        <div className="row row-cols-2 row-cols-md-3 row-cols-xl-4 g-3 gallery-grid">
          {frames.map((frame, index) => (
            <div className="col" key={frame.name}>
              <figure data-reveal data-scroll-motion>
                <button className="gallery-trigger" type="button" onClick={event => open(event, index)} aria-label={`${experience.enlarge}: ${labels.captions[index]}`}>
                  <img src={frameUrl(index)} alt="" width="960" height="540" loading="lazy" />
                  <span className="gallery-enlarge" aria-hidden="true">↗</span>
                </button>
                <figcaption>{labels.captions[index]}</figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <dialog className="gallery-dialog" ref={dialog} aria-labelledby="gallery-caption" onKeyDown={handleKeys} onClose={() => trigger.current?.focus()}>
        <div className="gallery-toolbar">
          <p id="gallery-caption" aria-live="polite">{labels.captions[current]} <bdi>{current + 1} / {frames.length}</bdi></p>
          <button type="button" onClick={() => dialog.current.close()} aria-label={experience.close} autoFocus>×</button>
        </div>
        <div className="gallery-slides">
          {visited && frames.map((frame, index) => (
            <img key={frame.name} className={index === current ? "active-slide" : ""}
              src={frameUrl(index)} alt="" width="960" height="540" />
          ))}
        </div>
        <div className="gallery-toolbar gallery-controls">
          <button type="button" aria-label={experience.previous} onClick={() => advance(-1)}>←</button>
          <button type="button" aria-label={experience.next} onClick={() => advance(1)}>→</button>
        </div>
      </dialog>
    </section>
  );
}
