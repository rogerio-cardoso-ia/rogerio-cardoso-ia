import type { Metadata } from "next";
import Link from "next/link";
import { projects, stageLabel } from "@/content/registry";

export const metadata: Metadata = {
  title: "Laboratório",
  description: "Onde eu testo na prática as ideias dos artigos. Cada projeto mostra em que estágio está.",
};

export default function Laboratorio() {
  return (
    <>
      <main className="wrap section">
        <div className="stack intro">
          <h1 style={{ fontSize: "clamp(38px, 4.7vw, 60px)" }}>Laboratório</h1>
          <p className="lead">
            Onde eu testo na prática as ideias dos artigos. Alguns projetos viram ferramenta de verdade, outros ficam só
            como aprendizado. O selo mostra em que estágio cada um está.
          </p>
        </div>
        <div className="rows">
          {projects.map((p) => (
            <div className="row" key={p.title}>
              <span className={`row-stage stage-${p.stage}`}>{stageLabel[p.stage]}</span>
              <div className="row-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
              {p.link && <Link className="row-link" href={p.link.href}>{p.link.label}</Link>}
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
