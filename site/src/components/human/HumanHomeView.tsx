import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { ContactBand } from "@/components/ContactBand";
import { ArchitectureFlow } from "@/components/human/ArchitectureFlow";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { bentoTracks, contact, credentials, photo, techResults, techStats } from "@/content/registry";
import { formatDate, listArticles } from "@/lib/articles";

const card = "rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:p-7";

function TrackCard({ track, tone }: { track: (typeof bentoTracks)["devs"]; tone: "terracotta" | "periwinkle" }) {
  return (
    <Link
      href="/tecnologia/"
      className={`${card} group flex flex-col gap-4 transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal`}
    >
      <span
        className={`self-start rounded-[4px] px-3 py-1 font-hand text-xl font-bold text-navy shadow-sm ${
          tone === "terracotta" ? "-rotate-2 bg-terracotta" : "rotate-2 bg-periwinkle"
        }`}
      >
        {track.kicker}
      </span>
      <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-navy">{track.title}</h3>
      <p className="text-[15px] leading-relaxed text-slate-600">{track.text}</p>
      <ul className="flex flex-wrap gap-2" aria-label="Temas">
        {track.topics.map((t) => (
          <li key={t} className="rounded-full border border-slate-200 px-3 py-1 text-[13px] font-medium text-slate-700">
            {t}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-royal">
        Ver a trilha <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function HumanHomeView() {
  const latest = listArticles("devs").slice(0, 4);
  return (
    <main>
      {/* Hero */}
      <section className={`mx-auto grid max-w-[1180px] items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20 ${photo ? "md:grid-cols-[1.25fr_1fr]" : "[&>div]:max-w-[820px]"}`}>
        <div className="flex flex-col gap-6">
          <p className="font-hand text-3xl font-bold leading-none text-royal">Oi, eu sou o Rogério.</p>
          <h1 className="text-[clamp(38px,5.6vw,64px)] font-extrabold leading-[1.04] tracking-tight text-navy text-balance">
            A tecnologia muda toda hora. Quem tem estrada aprende mais rápido.
          </h1>
          <p className="max-w-[60ch] text-lg leading-relaxed text-slate-600">
            Para quem tem estrada em engenharia ou em negócio, conhece sistemas antigos por dentro e quer se atualizar em arquitetura
            moderna e IA sem recomeçar do zero. Conteúdo direto, de um engenheiro de computação que constrói sistemas há
            mais de 10 anos.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/artigos/?para=engenharia" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-navy px-6 font-bold text-white shadow-[0_4px_0_#020617] transition-transform hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal">
              Sou de engenharia
            </Link>
            <Link href="/artigos/?para=negocio" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-navy px-6 font-bold text-white shadow-[0_4px_0_#020617] transition-transform hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal">
              Sou de negócio
            </Link>
            </div>
            <Link
              href="/tecnologia/"
              className="inline-flex min-h-12 items-center px-2 font-bold text-navy underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              Ver as trilhas
            </Link>
          </div>
        </div>

        {/* Photo only when there is a real one: a placeholder card filled a whole phone screen. */}
        {photo && (
          <figure className="mx-auto w-full max-w-[220px] md:max-w-[340px]" aria-label="Rogério Cardoso">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="Rogério Cardoso" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-[0_30px_60px_-30px_rgba(15,23,42,0.7)]" />
          </figure>
        )}
      </section>

      {/* Bento grid */}
      <section id="arquitetura" aria-label="Trilhas, arquitetura e artigos" className="mx-auto max-w-[1180px] px-4 pb-20 sm:px-6">
        <BentoGrid>
          <TrackCard track={bentoTracks.devs} tone="terracotta" />
          <TrackCard track={bentoTracks.product} tone="periwinkle" />

          <BentoCard className="lg:row-span-2">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold text-navy">Últimos artigos</h2>
              <Link href="/artigos/" className="text-sm font-bold text-royal hover:underline">Ver todos</Link>
            </div>
            <ul className="flex flex-col divide-y divide-slate-100">
              {latest.map((a) => (
                <li key={a.slug}>
                  <Link href={`/artigos/${a.slug}/`} className="group flex flex-col gap-2 py-4 focus-visible:outline-2 focus-visible:outline-royal">
                    <span className="font-bold leading-snug text-navy group-hover:underline group-hover:underline-offset-4">{a.title}</span>
                    <span className="line-clamp-2 text-sm text-slate-600">{a.description}</span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-slate-500">
                      <Clock className="size-3.5" aria-hidden="true" /> {a.readingTime} min, {formatDate(a.date)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </BentoCard>

          <BentoCard className="gap-5 lg:col-span-2">
            <div className="relative flex flex-col gap-1">
              <h2 className="text-xl font-extrabold text-navy">Como um sistema de IA funciona em produção</h2>
              <p className="text-[15px] text-slate-600">Passe o mouse ou toque em cada etapa.</p>
            </div>
            <div className="relative"><ArchitectureFlow /></div>
          </BentoCard>
        </BentoGrid>
      </section>

      {/* Results */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-6 px-4 py-14 sm:px-6">
          <div className="flex min-w-[240px] flex-1 flex-col gap-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy">Resultados reais</h2>
            <p className="text-slate-600">Pessoas que eu acompanhei de perto. E contando.</p>
            {techResults.length > 0 && (
              <Link href="/tecnologia/#resultados" className="font-bold text-royal underline-offset-4 hover:underline">Ver os detalhes</Link>
            )}
          </div>
          {techStats.map((s, i) => (
            <div
              key={s.label}
              className={`flex min-h-36 min-w-[140px] max-w-[220px] flex-1 flex-col justify-between rounded-[4px] p-5 shadow-lg ${
                i % 2 ? "rotate-2 bg-periwinkle" : "-rotate-2 bg-terracotta"
              }`}
            >
              <span className="text-5xl font-extrabold text-navy">{s.value}</span>
              <span className="font-hand text-2xl font-bold leading-tight text-navy">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-20 sm:px-6 [&>*]:max-w-[720px]">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy">De VB6 a inteligência artificial</h2>
        <p className="leading-relaxed text-slate-600">
          Sou engenheiro de computação e trabalho com software em São Paulo há mais de 10 anos, construindo sistemas
          para o mercado financeiro. Comecei no VB6, passei por .NET e Java e hoje trabalho com Python e IA. Precisei
          me reinventar várias vezes. É esse caminho que eu quero encurtar para você.
        </p>
        <p className="text-sm leading-relaxed text-slate-500">{credentials.slice(0, 3).join(". ")}.</p>
        <p className="text-slate-600">
          Código e projetos no <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.github}>GitHub</a>.
          Novidades no <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.linkedin}>LinkedIn</a>.
        </p>
      </section>

      <ContactBand title="Tem uma dúvida de carreira?" text="Me manda. As perguntas que mais aparecem viram os próximos artigos." />
    </main>
  );
}
