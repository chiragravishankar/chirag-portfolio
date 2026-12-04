import Reveal from "./Reveal";
import Stat from "./Stat";
import { STATS } from "../data";

export default function Stats() {
  return (
    <section className="stats" aria-label="By the numbers">
      <div className="wrap">
        <div className="stats__grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stats__item" delay={(i % 5) * 0.05}>
              <strong>
                <Stat value={s.value} />
              </strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
