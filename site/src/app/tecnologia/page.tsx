import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { devTracks, techResults, techStats } from "@/content/registry";
import { JourneyMap } from "@/components/JourneyMap";

export const metadata: Metadata = {
  title: "Trilhas",
  description:
    "Engenharia e negócio para quem tem estrada: legado, arquitetura moderna e IA, sem recomeçar do zero. E uma trilha de apoio para quem está chegando.",
};

const levels = [
  { id: "experiente", title: "Trilhas principais", text: "Para quem já trabalha há anos com engenharia ou com negócio." },
  { id: "comecando", title: "Começando agora?", text: "Primeiro emprego, mudança de área ou estudando por conta. Tem uma trilha de apoio para você também." },
] as const;

export default function Tecnologia() {
  const main = devTracks.filter((t) => t.level === "experiente" && t.branches);
  const beginners = devTracks.filter((t) => t.level === "comecando");
  return (
    <>
      <main>
        <section className="wrap section">
          <div className="stack intro" style={{ maxWidth: 760 }}>
            <p className="eyebrow">Trilhas</p>
            <h1>Para quem já tem estrada.</h1>
            <p className="lead">
              Você conhece o sistema antigo por dentro, e isso vale muito. Aqui é atualizar, não recomeçar: engenharia e negócio,
              com arquitetura moderna e IA sem jogar fora o que você já sabe. Tudo vem de mais de 10 anos construindo
              sistemas onde erro custa caro.
            </p>
          </div>

          <div id="resultados" className="tech-results" aria-label="Resultados">
            <dl className="stats">
              {techStats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            {techResults.length > 0 && <div className="results">
              {techResults.map((r) => (
                <figure key={r.result} className="result">
                  <p className="result-grade">{r.result}</p>
                  <figcaption>
                    <strong>{r.who}</strong>
                    <span className="muted">{r.note}</span>
                  </figcaption>
                </figure>
              ))}
            </div>}
            <p className="caption" style={{ marginTop: 20, fontSize: 14 }}>
              Resultados reais, publicados com autorização. O mérito é de quem fez o trabalho.
            </p>
          </div>

          <div className="stack" style={{ marginTop: 48 }}>
            <h2 id="trilhas-experiente">Escolha a sua jornada</h2>
            <p className="muted">Siga os passos na ordem. O que já está publicado tem link; o resto está na fila.</p>
            <div className="mm-tabs" role="navigation" aria-label="Jornadas">
              <a href="#mapa-engenharia">Sou de engenharia</a>
              <a href="#mapa-negocio">Sou de negócio</a>
            </div>
          </div>
          {main.map((t) => (
            <JourneyMap key={t.id} track={t} label={t.audience === "engenharia" ? "Jornada Engenharia" : "Jornada Negócio"} />
          ))}

          {beginners.length > 0 && (
            <div className="stack" style={{ marginTop: 64 }}>
              <h2 id="trilhas-comecando">{levels[1].title}</h2>
              <p className="muted">{levels[1].text}</p>
              <div className="tracks" aria-labelledby="trilhas-comecando">
                {beginners.map((t) => (
                  <div className="track" key={t.id}>
                    <h3>{t.title}</h3>
                    <p className="muted">{t.text}</p>
                    <ul>
                      {t.topics.map((topic) => <li key={topic}>{topic}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p style={{ marginTop: 40 }}>
            <Link href="/artigos/" className="back">Ver todos os artigos</Link>
          </p>
        </section>

        <ContactBand
          title="Tem uma dúvida de carreira?"
          text="Me manda. As perguntas que mais aparecem viram os próximos artigos."
        />
      </main>
    </>
  );
}
