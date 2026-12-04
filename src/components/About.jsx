import { Fragment, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { PROFILE, FOCUS, images } from "../data";
import { prefersReducedMotion } from "../hooks";

/* The statement is a list of words plus inline "stickers", lit up as you scroll. */
const STATEMENT = [
  "I'm", "Chirag", { sticker: "avatar" }, ",", "and", "I", "work", "where", "deep", "technology", "meets",
  "go-to-market", ":", "communities", { sticker: "shardeum" }, ",", "founder", "programs", { sticker: "polygon" }, ",",
  "launches", { sticker: "rome" }, ",", "and", "now", "a", "company", "of", "my", "own", ".",
];

const STICKERS = {
  avatar: { src: images.avatar, cls: "inline-sticker--round", rot: -6 },
  polygon: { src: images.polygonLogo, cls: "", rot: 8 },
  rome: { src: images.romeLogo, cls: "", rot: -4 },
  shardeum: { src: images.shardeumLogo, cls: "", rot: 6 },
};

function Statement() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top hits 85% of the viewport, 1 when its bottom reaches 45%
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.4);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const lit = Math.round(progress * STATEMENT.length);

  return (
    <p className="statement" ref={ref}>
      {STATEMENT.map((t, i) => {
        const on = i < lit ? "is-lit" : "";
        if (typeof t === "string") {
          const glue = t === "," || t === "." || t === ":";
          return (
            <Fragment key={i}>
              {i > 0 && !glue && " "}
              <span className={`statement__word ${on}`}>{t}</span>
            </Fragment>
          );
        }
        const s = STICKERS[t.sticker];
        return (
          <Fragment key={i}>
          {" "}
          <span
            className={`inline-sticker ${s.cls} ${on}`}
            style={{ "--rot": `${s.rot}deg` }}
            aria-hidden="true"
          >
            <img src={s.src} alt="" />
          </span>
          </Fragment>
        );
      })}
    </p>
  );
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap">
        <Statement />

        <Reveal className="chips">
          {FOCUS.map((f, i) => (
            <span key={f} className={`chip chip--${i}`}>
              {f}
            </span>
          ))}
        </Reveal>

        <div className="bio">
          <Reveal className="bio__text">
            <div className="label">About</div>
            {PROFILE.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}

            <div className="label label--spaced">Education</div>
            <ol className="timeline">
              {PROFILE.education.map((e) => (
                <li key={e.what}>
                  <span className="mono muted">{e.when}</span>
                  <strong>{e.what}</strong>
                  <span>{e.where}</span>
                </li>
              ))}
            </ol>
            <ul className="ticks">
              {PROFILE.collegeHighlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="bio__side" delay={0.15}>
            <figure className="polaroid polaroid--large">
              <img src={images.headshot} alt="Chirag Ravishankar at the Golden Gate Bridge" />
              <figcaption>it's me ✌️</figcaption>
            </figure>
            <dl className="now">
              <div>
                <dt>Based in</dt>
                <dd>{PROFILE.location}</dd>
              </div>
              <div>
                <dt>Studying</dt>
                <dd>Management of Technology, NYU Tandon</dd>
              </div>
              <div>
                <dt>Building</dt>
                <dd>
                  <a href="#building">Buransh</a>, AI booking for hotels
                </dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{PROFILE.languages}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
