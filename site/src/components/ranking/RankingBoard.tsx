"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { T } from "@/components/T";
import { rankingCopy as c } from "@/content/ui-copy";
import { type TrailRole, trailRoles } from "@/content/trail";
import { type BoardRow, loadBoard, loadPosition, useMember } from "@/lib/ranking";
import { usePersona } from "@/lib/trail-state";

// One role at a time (the reader's own role first). Top 50 by share of the trail done, plus the reader's spot.
export function RankingBoard() {
  const { persona, ready } = usePersona();
  const { member, leave } = useMember();
  const [role, setRole] = useState<TrailRole | null>(null);
  const [rows, setRows] = useState<BoardRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [spot, setSpot] = useState<number | null>(null);
  const [left, setLeft] = useState(false);

  useEffect(() => {
    if (ready && !role) setRole(persona?.role ?? "dev");
  }, [ready, persona, role]);

  useEffect(() => {
    if (!role) return;
    let live = true;
    setRows(null);
    setFailed(false);
    loadBoard(role).then((r) => {
      if (!live) return;
      if (r.ok) setRows(r.data);
      else setFailed(true);
    });
    setSpot(null);
    if (member && persona?.role === role) loadPosition(member, role).then((r) => live && r.ok && setSpot(r.data));
    return () => { live = false; };
  }, [role, member, persona]);

  const onLeave = async () => {
    const r = await leave();
    if (r?.ok) { setLeft(true); setSpot(null); if (role) loadBoard(role).then((b) => b.ok && setRows(b.data)); }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="rank-tabs" role="group" aria-label={c.pickRole.pt}>
        {trailRoles.map((r) => (
          <button key={r.id} type="button" className="rank-tab" aria-pressed={role === r.id} onClick={() => setRole(r.id)}>
            <T t={r.label} />
          </button>
        ))}
      </div>

      {member && spot !== null && (
        <p className="trail-milestone is-open"><T t={c.yourSpot} />: <b>#{spot}</b> · {member.nickname}</p>
      )}

      <div aria-live="polite">
        {failed ? (
          <p className="form-status is-err"><T t={c.offline} /></p>
        ) : rows === null ? (
          <p className="trail-small"><T t={c.loading} /></p>
        ) : rows.length === 0 ? (
          <p className="trail-small"><T t={c.empty} /></p>
        ) : (
          <ol className="rank-list">
            {rows.map((r, i) => {
              const me = member?.nickname === r.nickname && spot === i + 1;
              return (
                <li key={`${r.nickname}-${i}`} className={`rank-row ${me ? "is-me" : ""}`}>
                  <span className="rank-pos">{i + 1}</span>
                  <span className="min-w-0">
                    <span className="rank-name block">{r.nickname}{me && <> (<T t={c.you} />)</>}</span>
                    <span className="rank-bar" aria-hidden="true"><span style={{ width: `${r.pct}%` }} /></span>
                  </span>
                  <span className="rank-score">{r.done}/{r.total} <T t={c.steps} /></span>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {left && <p className="form-status is-ok"><T t={c.left} /></p>}
      {!member && !left && (
        <div className="trail-card">
          <p><T t={c.notIn} /></p>
          <Link className="btn btn-primary self-start" href="/reskill/"><T t={c.start} /> <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" /></Link>
        </div>
      )}
      {member && (
        <button type="button" className="trail-link self-start" style={{ marginLeft: 0 }} onClick={onLeave}><T t={c.leave} /></button>
      )}
      <p className="trail-small"><T t={c.retention} /></p>
    </div>
  );
}
