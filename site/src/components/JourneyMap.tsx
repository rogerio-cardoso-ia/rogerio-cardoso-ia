import Link from "next/link";
import type { Track } from "@/lib/schemas";
import { listArticles } from "@/lib/articles";
import { T } from "@/components/T";
import { tracksEn, ui } from "@/content/ui-copy";
import type { L } from "@/lib/i18n";

// Journey mind map: the track in the center, ordered branches (steps) and their topics.
// Published topics link to the article; the rest show as "em breve". Plain HTML lists, so it reads well
// with a screen reader and in the Agent view; CSS draws the branches (vertical on phones, sideways on desktop).
export function JourneyMap({ track, label }: { track: Track; label: L }) {
  const en = tracksEn[track.id];
  if (!track.branches) return null;
  const published = new Map(listArticles().map((a) => [a.slug, a]));
  return (
    <section className="mm" id={`mapa-${track.audience}`} aria-labelledby={`mapa-${track.id}`}>
      <div className="mm-root">
        <span className="mm-kicker"><T t={label} /></span>
        <h3 id={`mapa-${track.id}`}><T pt={track.title} en={en?.title} /></h3>
        <p><T pt={track.text} en={en?.text} /></p>
      </div>
      <ol className="mm-branches">
        {track.branches.map((branch, i) => (
          <li className="mm-branch" key={branch.title}>
            <p className="mm-node">
              <span className="mm-step" aria-hidden="true">{i + 1}</span>
              <T pt={branch.title} en={en?.branches?.[i]} />
            </p>
            <ul className="mm-leaves">
              {branch.topics.map((topic) => {
                if (!topic.slug) {
                  return (
                    <li key={topic.title}>
                      <span className="mm-leaf is-soon">
                        {topic.title}
                        <span className="mm-badge"><T t={ui.soon} /></span>
                      </span>
                    </li>
                  );
                }
                const article = published.get(topic.slug);
                if (!article) throw new Error(`Journey map "${track.id}" links to a missing article: ${topic.slug}`);
                return (
                  <li key={topic.title}>
                    <Link className="mm-leaf is-live" href={`/artigos/${topic.slug}/`}>
                      <T pt={topic.title} en={article.en?.title} />
                      {!article.en && <span className="mm-meta" data-l="en">PT</span>}
                      <span className="mm-meta">{article.readingTime} min</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
