import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { contact, devTracks, techResults, techStats } from "@/content/registry";
import { formatDate, listArticles, listSeries } from "@/lib/articles";
import { ArticleCards } from "@/components/ArticleCards";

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
  const articles = listArticles("devs");
  const fundamentals = listSeries("Fundamentos");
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

          {levels.map((lv) => {
            const tracks = devTracks.filter((t) => t.level === lv.id);
            if (tracks.length === 0) return null;
            return (
              <div key={lv.id} className="stack" style={{ marginTop: 48 }}>
                <h2 id={`trilhas-${lv.id}`}>{lv.title}</h2>
                <p className="muted">{lv.text}</p>
                <div className="tracks" aria-labelledby={`trilhas-${lv.id}`}>
                  {tracks.map((t) => (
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
            );
          })}
        </section>

        {fundamentals.length > 0 && (
          <section className="wrap section" aria-labelledby="fundamentos" style={{ paddingTop: 0 }}>
            <div className="stack intro">
              <h2 id="fundamentos">Fundamentos</h2>
              <p className="lead">
                O porquê das práticas que todo PM e dev encontra no trabalho. Comece por aqui.
              </p>
            </div>
            <ArticleCards articles={fundamentals} />
          </section>
        )}

        <section className="surface">
          <div className="wrap section">
            <h2 className="intro">Todos os artigos</h2>
            {articles.length > 0 ? (
              <div className="rows">
                {articles.map((a) => (
                  <Link key={a.slug} href={`/artigos/${a.slug}/`} className="row article-row">
                    <span className="row-body">
                      <span className="article-row-title">{a.title}</span>
                      <span className="muted">{a.description}</span>
                    </span>
                    <span className="article-row-meta">{formatDate(a.date)}, {a.readingTime} min</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty">
                <h3>O primeiro artigo está sendo escrito</h3>
                <p className="muted">
                  Os temas acima são a fila. Enquanto isso, acompanhe pelo <a href={contact.linkedin}>LinkedIn</a> e
                  veja o código no <a href={contact.github}>GitHub</a>.
                </p>
              </div>
            )}
          </div>
        </section>

        <ContactBand
          title="Tem uma dúvida de carreira?"
          text="Me manda. As perguntas que mais aparecem viram os próximos artigos."
        />
      </main>
    </>
  );
}
