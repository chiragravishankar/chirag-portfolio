import { useEffect, useMemo, useRef, useState } from "react";
import { geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate } from "d3-geo";
import { feature } from "topojson-client";
import land110 from "world-atlas/land-110m.json";
import Reveal from "./Reveal";
import { PLACES, PLACE_TYPES } from "../data";
import { prefersReducedMotion } from "../hooks";

const LAND = feature(land110, land110.objects.land);
const TYPE_VAR = {
  organized: "--pin-organized",
  speaking: "--pin-speaking",
  sponsored: "--pin-sponsored",
  travel: "--pin-travel",
  home: "--pin-home",
};

function readColors(el) {
  const cs = getComputedStyle(el);
  const get = (v) => cs.getPropertyValue(v).trim();
  const c = { ocean: get("--globe-ocean"), land: get("--globe-land"), line: get("--globe-line"), rim: get("--globe-rim"), text: get("--text") };
  for (const [t, v] of Object.entries(TYPE_VAR)) c[t] = get(v);
  return c;
}

function Globe({ places, selected, onSelect }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const state = useRef({ rotate: [-78, -12], dragging: null, spin: true, target: null, size: 400 });
  const placesRef = useRef(places);
  const selectedRef = useRef(selected);
  placesRef.current = places;
  selectedRef.current = selected;

  // Fly to the selected place
  useEffect(() => {
    if (!selected) return;
    const s = state.current;
    const from = [-s.rotate[0], -s.rotate[1]];
    const to = [selected.lon, selected.lat];
    s.spin = false;
    if (prefersReducedMotion()) {
      s.rotate = [-to[0], -to[1]];
      return;
    }
    s.target = { interp: geoInterpolate(from, to), t0: performance.now(), dur: 900 };
  }, [selected]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const s = state.current;
    const projection = geoOrthographic().clipAngle(90);
    const path = geoPath(projection, ctx);
    const graticule = geoGraticule10();
    let colors = readColors(canvas);
    let raf;
    let last = performance.now();
    let colorTick = 0;
    const reduced = prefersReducedMotion();

    const resize = () => {
      const w = wrapRef.current.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.size = w;
      canvas.width = w * dpr;
      canvas.height = w * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${w}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrapRef.current);

    const draw = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if ((colorTick += dt) > 400) {
        colors = readColors(canvas);
        colorTick = 0;
      }
      if (s.target) {
        const p = Math.min((now - s.target.t0) / s.target.dur, 1);
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const [lon, lat] = s.target.interp(e);
        s.rotate = [-lon, -lat];
        if (p >= 1) s.target = null;
      } else if (s.spin && !s.dragging && !reduced) {
        s.rotate = [s.rotate[0] + dt * 0.006, s.rotate[1]];
      }

      const size = s.size;
      const r = size / 2 - 6;
      projection.scale(r).translate([size / 2, size / 2]).rotate(s.rotate);
      ctx.clearRect(0, 0, size, size);

      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.fillStyle = colors.ocean;
      ctx.fill();

      ctx.beginPath();
      path(graticule);
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 0.6;
      ctx.stroke();

      ctx.beginPath();
      path(LAND);
      ctx.fillStyle = colors.land;
      ctx.fill();

      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.strokeStyle = colors.rim;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const center = [-s.rotate[0], -s.rotate[1]];
      const sel = selectedRef.current;
      for (const pl of placesRef.current) {
        if (geoDistance([pl.lon, pl.lat], center) > Math.PI / 2 - 0.05) continue;
        const [x, y] = projection([pl.lon, pl.lat]);
        const isSel = sel && sel.name === pl.name;
        if (isSel) {
          const pulse = 8 + Math.sin(now / 250) * 3;
          ctx.beginPath();
          ctx.arc(x, y, pulse + 4, 0, Math.PI * 2);
          ctx.fillStyle = colors[pl.type];
          ctx.globalAlpha = 0.25;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.beginPath();
        ctx.arc(x, y, isSel ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = colors[pl.type];
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = colors.ocean;
        ctx.stroke();
        if (isSel) {
          ctx.font = "600 13px 'DM Sans', system-ui, sans-serif";
          ctx.fillStyle = colors.text;
          ctx.fillText(pl.name, x + 10, y - 8);
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const pick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const center = [-s.rotate[0], -s.rotate[1]];
      let best = null;
      let bestD = 14;
      for (const pl of placesRef.current) {
        if (geoDistance([pl.lon, pl.lat], center) > Math.PI / 2 - 0.05) continue;
        const [x, y] = projection([pl.lon, pl.lat]);
        const d = Math.hypot(x - mx, y - my);
        if (d < bestD) {
          bestD = d;
          best = pl;
        }
      }
      return best;
    };

    const onDown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      s.dragging = { x: e.clientX, y: e.clientY, rot: [...s.rotate], moved: false };
      s.target = null;
    };
    const onMove = (e) => {
      const d = s.dragging;
      if (!d) {
        canvas.style.cursor = pick(e) ? "pointer" : "grab";
        return;
      }
      const k = 180 / (s.size * 0.9);
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
      s.rotate = [d.rot[0] + dx * k, Math.max(-70, Math.min(70, d.rot[1] - dy * k))];
    };
    const onUp = (e) => {
      const d = s.dragging;
      s.dragging = null;
      if (d && !d.moved) {
        const hit = pick(e);
        if (hit) onSelect(hit);
      } else {
        s.spin = false;
      }
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, [onSelect]);

  return (
    <div className="globe" ref={wrapRef}>
      <canvas ref={canvasRef} role="img" aria-label="Globe with pins for every place Chirag has organized, spoken at, sponsored, or travelled to" />
    </div>
  );
}

export default function Events() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const shown = useMemo(() => (filter === "all" ? PLACES : PLACES.filter((p) => p.type === filter)), [filter]);
  const counts = useMemo(() => {
    const c = {};
    for (const p of PLACES) c[p.type] = (c[p.type] || 0) + 1;
    return c;
  }, []);
  const select = useMemo(() => (p) => setSelected(p), []);

  return (
    <section className="section events" id="events">
      <div className="wrap">
        <Reveal className="section__head">
          <div className="label">Events &amp; communities</div>
          <h2>400+ events, from a moving train to Token2049</h2>
          <p className="lede">
            Most were $0 workshops. Some were 1,000-person productions. Drag the globe, or pick a place from the list.
          </p>
        </Reveal>

        <div className="events__layout">
          <Reveal>
            <Globe places={shown} selected={selected} onSelect={select} />
          </Reveal>

          <div className="events__side">
            <div className="filters" role="group" aria-label="Filter places">
              <button type="button" className={`filter ${filter === "all" ? "is-on" : ""}`} onClick={() => setFilter("all")}>
                All <span>{PLACES.length}</span>
              </button>
              {Object.entries(PLACE_TYPES).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  className={`filter filter--${k} ${filter === k ? "is-on" : ""}`}
                  onClick={() => setFilter(k)}
                >
                  <i aria-hidden="true" />
                  {label} <span>{counts[k]}</span>
                </button>
              ))}
            </div>

            <div className="place-card" aria-live="polite">
              {selected ? (
                <>
                  <span className={`place-card__type type--${selected.type}`}>{PLACE_TYPES[selected.type]}</span>
                  <h3>{selected.name}</h3>
                  <p>{selected.what}</p>
                  {selected.year && <span className="mono muted">{selected.year}</span>}
                </>
              ) : (
                <p className="muted">Pick a pin or a place to see what happened there.</p>
              )}
            </div>

            <ul className="places">
              {shown.map((p) => (
                <li key={p.name}>
                  <button
                    type="button"
                    className={`place ${selected?.name === p.name ? "is-on" : ""}`}
                    onClick={() => setSelected(p)}
                  >
                    <i className={`type--${p.type}`} aria-hidden="true" />
                    <span>{p.name}</span>
                    <span className="mono muted">{p.year}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="callouts">
          <div>
            <strong>50 colleges</strong>
            <span>in 3 months across about 25 Indian states, a new campus every day</span>
          </div>
          <div>
            <strong>1,000+</strong>
            <span>attendees at India's biggest Proof of Community meetup</span>
          </div>
          <div>
            <strong>5+</strong>
            <span>keynotes and judging panels across Asia and Africa</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
