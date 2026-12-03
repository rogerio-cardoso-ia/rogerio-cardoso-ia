import Link from "next/link";
import type { Track } from "@/lib/schemas";
import { listArticles } from "@/lib/articles";

// Journey mind map: the track in the center, ordered branches (steps) and their topics.
// Published topics link to the article; the rest show as "em breve". Plain HTML lists, so it reads well
// with a screen reader and in the Agent view; CSS draws the branches (vertical on phones, sideways on desktop).
export function JourneyMap({ track, label }: { track: Track; label: string }) {
  if (!track.branches) return null;
  const published = new Map(listArticles().map((a) => [a.slug, a]));
  return (
    <section className="mm" id={`mapa-${track.audience}`} aria-labelledby={`mapa-${track.id}`}>
      <div className="mm-root">
        <span className="mm-kicker">{label}</span>
        <h3 id={`mapa-${track.id}`}>{track.title}</h3>
        <p>{track.text}</p>
      </div>
      <ol className="mm-branches">
        {track.branches.map((branch, i) => (
          <li className="mm-branch" key={branch.title}>
            <p className="mm-node">
              <span className="mm-step" aria-hidden="true">{i + 1}</span>
              {branch.title}
            </p>
            <ul className="mm-leaves">
              {branch.topics.map((topic) => {
                if (!topic.slug) {
                  return (
                    <li key={topic.title}>
                      <span className="mm-leaf is-soon">
                        {topic.title}
                        <span className="mm-badge">em breve</span>
                      </span>
                    </li>
                  );
                }
                const article = published.get(topic.slug);
                if (!article) throw new Error(`Journey map "${track.id}" links to a missing article: ${topic.slug}`);
                return (
                  <li key={topic.title}>
                    <Link className="mm-leaf is-live" href={`/artigos/${topic.slug}/`}>
                      {topic.title}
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
