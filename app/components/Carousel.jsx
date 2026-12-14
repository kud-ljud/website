"use client";

import { useRef, useState } from "react";
import s from "./Carousel.module.css";

// Native scroll-snap does the sliding (so touch swiping works for free); the arrows just scroll one slide.
export default function Carousel({ images, title, labels }) {
  const track = useRef(null);
  const [i, setI] = useState(0);

  const go = (d) => {
    const el = track.current;
    const next = (i + d + images.length) % images.length; // wraps around
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className={s.carousel}>
      <div
        className={s.slides}
        ref={track}
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {images.map((src, n) => (
          <img className={s.slide} key={src + n} src={src} alt={`${title} – ${labels.photo} ${n + 1}`} loading={n ? "lazy" : undefined} />
        ))}
      </div>
      {images.length > 1 && (
        <>
          <button className={`${s.arrow} ${s.prev}`} onClick={() => go(-1)} aria-label={labels.prev}>←</button>
          <button className={`${s.arrow} ${s.next}`} onClick={() => go(1)} aria-label={labels.next}>→</button>
          <span className={s.count}>{i + 1} / {images.length}</span>
        </>
      )}
    </div>
  );
}
