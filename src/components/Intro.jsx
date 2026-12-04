import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../hooks";

/*
  Cinematic entrance. Drop photos into src/assets/intro/ (jpg, png or webp).
  They play in filename order, so prefix them 01-, 02-, ... The last photo is
  the "hero" frame that holds under "One story.", so make it the strongest one.
*/
const FILES = import.meta.glob("../assets/intro/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});
const PHOTOS = Object.keys(FILES)
  .sort()
  .map((k) => FILES[k]);

// Stand-in frames until real photos are added
const PLACEHOLDERS = [
  "Token2049", "Jagriti Yatra", "ETHIndia", "50 colleges", "Proof of Community",
  "Polygon", "Rome Protocol", "Shardeum", "ETHBangkok", "Mangalore", "New York", "Buransh",
];
const FRAMES = PHOTOS.length ? PHOTOS.map((src) => ({ src })) : PLACEHOLDERS.map((label) => ({ label }));

// Montage gets faster as it goes: the last frame is held for the final line
const STEP = [520, 420, 340, 280, 230, 190, 160, 140, 120, 110, 100, 95, 90, 90, 90, 90, 90, 90];
const TINTS = ["#e8572a", "#ffb03a", "#1f7a55", "#3b6cff", "#c2410c"];
const SEEN_KEY = "intro-seen";

function letters(text) {
  return [...text].map((c, i) => (
    <span key={i} style={{ "--i": i }}>
      {c === " " ? " " : c}
    </span>
  ));
}

function shouldPlay() {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return false;
  if (new URLSearchParams(window.location.search).has("intro")) return true;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

export default function Intro() {
  const [on] = useState(shouldPlay);
  const [phase, setPhase] = useState("gate"); // gate → run → open → gone
  const [frame, setFrame] = useState(0);
  const [word, setWord] = useState(null); // { id, state }
  const [count, setCount] = useState(0);
  const [tint, setTint] = useState(null);
  const [brand, setBrand] = useState(false);
  const timers = useRef([]);
  const done = useRef(false);

  const at = (ms, f) => timers.current.push(setTimeout(f, ms));

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    timers.current.forEach(clearTimeout);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode */
    }
    setPhase("open");
    document.body.classList.remove("intro-on");
    setTimeout(() => setPhase("gone"), 1400);
  }, []);

  useEffect(() => {
    if (!on) return;
    document.body.classList.add("intro-on");
    // Warm the cache so the montage never shows a half-loaded frame
    FRAMES.forEach((f) => {
      if (f.src) new Image().src = f.src;
    });
    const onKey = (e) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      timers.current.forEach(clearTimeout);
      document.body.classList.remove("intro-on");
    };
  }, [on, finish]);

  const start = () => {
    setPhase("run");
    let t = 350;
    at(t, () => setWord({ id: "w1", state: "in" }));
    at(t + 1350, () => setWord({ id: "w1", state: "out" }));

    // Montage
    t += 1650;
    const last = FRAMES.length - 1;
    for (let i = 1; i <= last; i++) {
      const k = i;
      t += STEP[Math.min(i - 1, STEP.length - 1)];
      at(t, () => {
        setFrame(k);
        setCount(Math.round((k / last) * 400));
        setTint(k < last && k % 3 === 0 ? TINTS[k % TINTS.length] : null);
      });
    }

    // Hold the hero frame for the second line, then the name
    t += 450;
    at(t, () => {
      setTint(null);
      setWord({ id: "w2", state: "in" });
    });
    t += 1500;
    at(t, () => setWord({ id: "w2", state: "out" }));
    t += 350;
    at(t, () => {
      setWord(null);
      setBrand(true);
    });
    t += 1700;
    at(t, finish);
  };

  if (!on || phase === "gone") return null;

  const running = phase !== "gate";

  return (
    <div
      className={`intro intro--${phase}`}
      aria-hidden="true"
      onClick={running ? finish : undefined}
    >
      <div className="intro__frames">
        {FRAMES.map((f, i) => (
          <div key={i} className={`intro__frame ${running && i === frame ? "is-on" : ""}`}>
            {f.src ? (
              <img src={f.src} alt="" draggable="false" />
            ) : (
              <div className={`intro__ph intro__ph--${i % 4}`}>
                <span>{f.label}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="intro__shade" />
      <div className="intro__tint" style={{ background: tint || "transparent", opacity: tint ? 0.55 : 0 }} />
      <div className="intro__grain" />

      <div className="intro__lb intro__lb--t" />
      <div className="intro__lb intro__lb--b" />

      <div className="intro__stage">
        <div className={`intro__w ${word?.id === "w1" ? `is-${word.state}` : ""}`}>{letters("400 events.")}</div>
        <div className={`intro__w intro__w--serif ${word?.id === "w2" ? `is-${word.state}` : ""}`}>
          {letters("One story.")}
        </div>
        <div className={`intro__brand ${brand ? "is-on" : ""}`}>
          <span className="intro__name">Chirag Ravishankar</span>
          <span className="intro__roles">Go-to-market · Community · Founder</span>
        </div>
      </div>

      {running && (
        <>
          <div className="intro__counter">
            <span>{String(count).padStart(3, "0")}</span> / 400 events
          </div>
          <span className="intro__skip">Click or press Esc to skip</span>
        </>
      )}

      <div className="intro__flash" />

      <div className={`intro__gate ${running ? "is-off" : ""}`}>
        <div className="intro__gate-inner">
          <div className="intro__kicker">Chirag Ravishankar</div>
          <h2>
            400 events. <em>One story.</em>
          </h2>
          <button type="button" className="intro__enter" onClick={start}>
            Enter <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="intro__skipgate" onClick={finish}>
            Skip intro
          </button>
        </div>
      </div>
    </div>
  );
}
