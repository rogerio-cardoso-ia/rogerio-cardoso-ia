import Link from "next/link";
import { ArrowRight, Bot, FolderGit2 } from "lucide-react";
import type { ReactNode } from "react";
import { aboutHero, projects, projectsCopy, tools, toolsCopy } from "@/content/about";

type Card = (typeof projects)[number];

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link href={href}>{children}</Link>
  );
}

function CardGrid({ items, icon }: { items: Card[]; icon: ReactNode }) {
  return (
    <ul className="lab-grid">
      {items.map((item) => (
        <li key={item.title} className={item.href ? "lab-card" : "lab-card is-soon"}>
          <div className="lab-top">
            {icon}
            <span className={item.live ? "lab-status is-live" : "lab-status"}>{item.status}</span>
          </div>
          <h3>{item.href ? <CardLink href={item.href}>{item.title}</CardLink> : item.title}</h3>
          <p>{item.text}</p>
          <ul className="lab-tags" aria-label="Tags">{item.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          {item.href && <span className="lab-cta" aria-hidden="true">{item.cta} →</span>}
        </li>
      ))}
    </ul>
  );
}

function Heading({ id, eyebrow, title, text }: { id: string; eyebrow: string; title: string; text: string }) {
  return (
    <div className="stack intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="home-h2">{title}</h2>
      <p className="lead">{text}</p>
    </div>
  );
}

export function AboutHero() {
  return (
    <main id="top" className="relative mx-auto max-w-[760px] px-4 pb-14 pt-10 sm:px-6 md:pt-16">
      <p className="eyebrow">{aboutHero.eyebrow}</p>
      <h1 className="metal mt-2 text-[clamp(30px,5.4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance">
        {aboutHero.title}
      </h1>
      <p className="mt-4 text-[17px] leading-relaxed text-slate-600 text-pretty">{aboutHero.lead}</p>
      <div className="actions mt-8">
        <a href="#projetos" className="btn btn-primary">{aboutHero.ctaProjects} <ArrowRight className="size-4" aria-hidden="true" /></a>
        <a href="#ferramentas" className="btn btn-outline">{aboutHero.ctaTools}</a>
      </div>
    </main>
  );
}

export function ProjectsSection() {
  return (
    <section id="projetos" className="wrap home-section" aria-labelledby="projetos-title">
      <Heading id="projetos-title" eyebrow={projectsCopy.eyebrow} title={projectsCopy.title} text={projectsCopy.text} />
      <CardGrid items={projects} icon={<FolderGit2 className="size-5" aria-hidden="true" />} />
    </section>
  );
}

export function ToolsSection() {
  return (
    <section id="ferramentas" className="wrap home-section" aria-labelledby="ferramentas-title">
      <Heading id="ferramentas-title" eyebrow={toolsCopy.eyebrow} title={toolsCopy.title} text={toolsCopy.text} />
      <CardGrid items={tools} icon={<Bot className="size-5" aria-hidden="true" />} />
    </section>
  );
}
