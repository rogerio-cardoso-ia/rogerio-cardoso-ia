import Link from "next/link";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { siteUrl } from "@/content/registry";
import { contextCopy, labCopy, labItems, roadmapCopy, skillsCopy } from "@/content/home";
import { listArticles } from "@/lib/articles";
import { listSkills } from "@/lib/skills";
import { getEcosystem } from "@/lib/ecosystem";

function Heading({ id, eyebrow, title, text }: { id: string; eyebrow: string; title: string; text: string }) {
  return (
    <div className="stack intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="home-h2">{title}</h2>
      <p className="lead">{text}</p>
    </div>
  );
}

export function SkillsSection() {
  const skills = listSkills();
  const install = [
    "Install these agent skills. For each URL, download the file and save it as <your skills folder>/<name>/SKILL.md, keeping the content exactly as it is:",
    ...skills.map((s) => `- ${siteUrl}/skills/${s.name}.md`),
    "Then tell me which slash commands are available.",
  ].join("\n");
  return (
    <section id="skills" className="wrap home-section" aria-labelledby="skills-title">
      <Heading id="skills-title" eyebrow={skillsCopy.eyebrow} title={skillsCopy.title} text={skillsCopy.text} />
      <CopyButton text={install} label={skillsCopy.copyInstall} copiedLabel={skillsCopy.copied} className="copy-btn-lg" />
      <ul className="skill-list">
        {skills.map((s) => (
          <li key={s.name}>
            <code className="skill-cmd">/{s.name}</code>
            <p>{s.description}</p>
            <a href={`/skills/${s.name}.md`} className="skill-link">{skillsCopy.open} <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ContextSection() {
  const articles = listArticles().slice(0, 6);
  return (
    <section id="articles" className="wrap home-section" aria-labelledby="articles-title">
      <Heading id="articles-title" eyebrow={contextCopy.eyebrow} title={contextCopy.title} text={contextCopy.text} />
      <ul className="ctx-grid">
        {articles.map((a) => (
          <li key={a.slug} className="ctx-card">
            <span className="card-series">{a.series ?? (a.category === "Tecnologia" ? "Tech" : a.category)}</span>
            <h3><Link href={`/artigos/${a.slug}/`}>{a.en?.title ?? a.title}</Link></h3>
            <p>{a.en?.description ?? a.description}</p>
            <div className="ctx-actions">
              <span className="caption">{a.en?.readingTime ?? a.readingTime} min read</span>
              <CopyButton text={contextCopy.prompt.replace("{url}", `${siteUrl}/context/${a.slug}.md`)} label={contextCopy.copy} copiedLabel={contextCopy.copied} />
            </div>
          </li>
        ))}
      </ul>
      <p className="home-more"><Link href="/artigos/">{contextCopy.all}</Link></p>
    </section>
  );
}

export function LabSection() {
  return (
    <section id="lab" className="wrap home-section" aria-labelledby="lab-title">
      <Heading id="lab-title" eyebrow={labCopy.eyebrow} title={labCopy.title} text={labCopy.text} />
      <ul className="lab-grid">
        {labItems.map((item) => (
          <li key={item.title} className={item.href ? "lab-card" : "lab-card is-soon"}>
            <div className="lab-top">
              <FlaskConical className="size-5" aria-hidden="true" />
              <span className={item.href ? "lab-status is-live" : "lab-status"}>{item.href ? labCopy.live : labCopy.soon}</span>
            </div>
            <h3>{item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</h3>
            <p>{item.text}</p>
            <ul className="lab-tags" aria-label="Tags">{item.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            {item.href && <span className="lab-cta" aria-hidden="true">{item.cta} →</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RoadmapSection() {
  const eco = getEcosystem();
  return (
    <section id="roadmap" className="wrap home-section" aria-labelledby="roadmap-title">
      <Heading id="roadmap-title" eyebrow={roadmapCopy.eyebrow} title={roadmapCopy.title} text={roadmapCopy.text} />
      <ol className="roadmap">
        {eco.stages.map((s, i) => (
          <li key={s.id}>
            <span className="roadmap-num" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p className="roadmap-q">{s.question}</p>
            <ul>
              {s.topics.map((t) =>
                t.article ? (
                  <li key={t.title}><Link href={`/artigos/${t.article.slug}/`}>{t.title}</Link></li>
                ) : (
                  <li key={t.title} className="is-soon">{t.title} <em>{roadmapCopy.soon}</em></li>
                ),
              )}
            </ul>
          </li>
        ))}
      </ol>
      <div className="actions" style={{ marginTop: 28 }}>
        <a href="#top" className="btn btn-primary">{roadmapCopy.cta}</a>
        <Link href="/ecossistema/" className="btn btn-outline">{roadmapCopy.full}</Link>
      </div>
    </section>
  );
}
