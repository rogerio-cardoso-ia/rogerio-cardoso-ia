import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { ContactBand } from "@/components/ContactBand";
import { ArchitectureFlow } from "@/components/human/ArchitectureFlow";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { Badge } from "@/components/ui/badge";
import { bentoTracks, contact, credentials, photo, techStats, timeline } from "@/content/registry";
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
      <section className="mx-auto grid max-w-[1180px] items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-[1.25fr_1fr] md:pb-24 md:pt-20">
        <div className="flex flex-col gap-6">
          <p className="font-hand text-3xl font-bold leading-none text-royal">Oi, eu sou o Rogério.</p>
          <h1 className="text-[clamp(38px,5.6vw,64px)] font-extrabold leading-[1.04] tracking-tight text-navy text-balance">
            Te ajudo a entrar e crescer em tecnologia.
          </h1>
          <p className="max-w-[60ch] text-lg leading-relaxed text-slate-600">
            Para devs com estrada que querem se atualizar sem jogar fora o que já sabem, para PMs e POs que precisam
            entender engenharia e IA sem programar, e para quem está chegando agora. Conteúdo direto, de um engenheiro de
            computação que constrói sistemas há mais de 10 anos.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/tecnologia/"
              className="inline-flex min-h-12 items-center rounded-xl bg-navy px-6 font-bold text-white shadow-[0_4px_0_#020617] transition-transform hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              Começar pela trilha
            </Link>
            <Link
              href="/artigos/"
              className="inline-flex min-h-12 items-center rounded-xl border-2 border-navy bg-white px-6 font-bold text-navy hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              Ler os artigos
            </Link>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[380px] pr-4 pt-6" aria-label="Rogério Cardoso">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-navy shadow-[0_30px_60px_-30px_rgba(15,23,42,0.7)]">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt="Rogério Cardoso" className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center">
                <div className="text-center">
                  <span className="block text-7xl font-extrabold tracking-tight text-white">RC</span>
                </div>
              </div>
            )}
          </div>
          <div className="absolute right-0 top-0 w-44 rotate-2 rounded-[4px] bg-periwinkle px-4 py-3 shadow-lg">
            <span className="font-hand text-2xl font-bold leading-tight text-navy">MBA USP + IA na FIAP</span>
          </div>
        </figure>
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
                    <span className="flex flex-wrap gap-1.5">
                      {a.tags.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </span>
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
            <DotPattern className="opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_40%,transparent)]" />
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
            <Link href="/tecnologia/#resultados" className="font-bold text-royal underline-offset-4 hover:underline">Ver os detalhes</Link>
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
      <section className="mx-auto grid max-w-[1180px] gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy">De VB6 a inteligência artificial</h2>
          <p className="leading-relaxed text-slate-600">
            Sou engenheiro de computação e trabalho com software em São Paulo há mais de 10 anos, construindo sistemas
            para o mercado financeiro. Precisei me reinventar várias vezes, e sei como é ter que aprender de novo. É esse
            caminho que eu quero encurtar para você.
          </p>
          <ol className="mt-2 grid grid-cols-2 gap-4">
            {timeline.map((t, i) => (
              <li key={t.year} className={`border-t-4 pt-3 ${i === timeline.length - 1 ? "border-terracotta" : "border-navy"}`}>
                <strong className="block font-extrabold text-navy">{t.year}</strong>
                <span className="text-sm text-slate-500">{t.text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy">Formação</h2>
          <ul className="flex flex-col gap-3">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-3 text-slate-700">
                <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-[2px] bg-terracotta" />
                {c}
              </li>
            ))}
          </ul>
          <p className="text-slate-600">
            Código e projetos no <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.github}>GitHub</a>.
            Novidades no <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.linkedin}>LinkedIn</a>.
          </p>
        </div>
      </section>

      <ContactBand title="Tem uma dúvida de carreira?" text="Me manda. As perguntas que mais aparecem viram os próximos artigos." />
    </main>
  );
}
