import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Check } from "@/components/Check";
import { primaryContact, pilotCapacity, studyPrinciples, studyResults, studyStats, studySteps } from "@/content/registry";
import { formatDate, listArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Reforço escolar",
  description:
    "O Caderno de Estudos transforma a revisão da escola em uma folha de estudo com resumo e exercícios, para imprimir e estudar longe da tela. Gratuito.",
};

export default function ReforcoEscolar() {
  const articles = listArticles("people");
  return (
    <>
      <main>
        <section className="wrap hero">
          <div className="hero-text">
            <Link className="back" href="/laboratorio/">Laboratório</Link>
            <p className="eyebrow">Projeto: Caderno de Estudos</p>
            <h1>Estudar melhor, com menos tempo de tela.</h1>
            <p className="lead">
              A escola manda a revisão, e o aluno nem sempre sabe por onde começar. O Caderno de Estudos transforma essa
              revisão numa folha com resumo e exercícios, para fazer no papel. Gratuito e sem anúncio.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={primaryContact.href}>Quero testar com meu filho</a>
            </div>
          </div>

          <figure className="hero-demo" aria-label="Exemplo: revisão da escola virando folha de estudo">
            <div className="bubble">
              <p className="bubble-meta">Revisão para a prova de Ciências</p>
              <p>Ciclo da água. Estados físicos da água. Mudanças de estado: fusão, evaporação, condensação.</p>
            </div>
            <div className="demo-arrow" aria-hidden="true">
              <svg width="18" height="28" viewBox="0 0 18 28" fill="none" stroke="#2747D8" strokeWidth="1.8" strokeLinecap="round">
                <path d="M9 2v22M3 18l6 6 6-6" />
              </svg>
              <span>o material é preparado e um adulto confere</span>
            </div>
            <div className="study-card">
              <div className="code-head">
                <span className="study-title">Folha de estudo</span>
                <span className="code-ok"><Check />conferida</span>
              </div>
              <ul className="study-list">
                <li><span>Resumo</span><span>3 temas em linguagem simples</span></li>
                <li><span>Exercícios</span><span>8 perguntas, do fácil ao difícil</span></li>
                <li><span>Gabarito</span><span>com explicação de cada resposta</span></li>
                <li><span>Formato</span><span>para imprimir ou ver no celular</span></li>
              </ul>
            </div>
          </figure>
        </section>

        <section className="wrap section" aria-labelledby="resultados">
          <h2 id="resultados" className="intro">Resultados até agora</h2>
          <dl className="stats">
            {studyStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="results">
            {studyResults.map((r) => (
              <figure key={r.who} className="result">
                <p className="result-grade">{r.result}</p>
                <figcaption>
                  <strong>{r.who}</strong>
                  <span className="muted">{r.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="caption" style={{ marginTop: 20, fontSize: 14 }}>
            Resultados reais, publicados com autorização dos responsáveis. O mérito é de quem estudou.
          </p>
        </section>

        <section className="surface">
          <div className="wrap section">
            <h2 className="intro">Como funciona</h2>
            <ol className="steps">
              {studySteps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="principles">
              {studyPrinciples.map((p) => (
                <div key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {articles.length > 0 && (
          <section className="wrap section">
            <h2 className="intro">Para ler em 3 minutos</h2>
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
          </section>
        )}

        <ContactBand
          title="Está em teste. Quer usar com o seu filho?"
          text={pilotCapacity.slots ? `${pilotCapacity.text} Hoje: ${pilotCapacity.slots}.` : pilotCapacity.text}
          showEmail={false}
        />
      </main>
    </>
  );
}
