import Reveal from "./Reveal";
import { BURANSH, PROJECTS } from "../data";
import { ArrowUpRight } from "../icons";

export default function Building() {
  return (
    <section className="section" id="building">
      <div className="wrap">
        <Reveal className="section__head">
          <div className="label">Building now</div>
          <h2>Projects &amp; ventures</h2>
        </Reveal>

        <Reveal className="venture">
          <div className="venture__main">
            <div className="venture__top">
              <span className="venture__mark" aria-hidden="true">✿</span>
              <div>
                <h3>{BURANSH.name}</h3>
                <span className="mono muted">{BURANSH.role} · {BURANSH.since}</span>
              </div>
            </div>
            <p className="venture__pitch">{BURANSH.pitch}</p>
            <p>{BURANSH.description}</p>
            <a className="button" href={BURANSH.url} target="_blank" rel="noopener noreferrer">
              useburansh.com <ArrowUpRight />
            </a>
          </div>
          <ul className="venture__points">
            {BURANSH.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>

        <div className="projects">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} className="project" delay={(i % 3) * 0.06}>
              <span className="mono muted">{p.kind}</span>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
