"use client";

// Anonymous role ranking. The reader picks a nickname; the browser keeps only { id, secret, nickname }.
// Progress is pushed after each finished step. Nothing else about the reader is sent.
import { useCallback, useEffect, useState } from "react";
import { rpc } from "@/lib/backend";
import type { TrailRole } from "@/content/trail";

export type Member = { id: string; secret: string; nickname: string };
export type BoardRow = { nickname: string; done: number; total: number; pct: number };

const KEY = "ranking-member";
const EVENT = "ranking-member-change";

function read(): Member | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return v && typeof v.id === "string" && typeof v.secret === "string" ? (v as Member) : null;
  } catch {
    return null;
  }
}

function write(m: Member | null) {
  try {
    if (m) localStorage.setItem(KEY, JSON.stringify(m));
    else localStorage.removeItem(KEY);
  } catch {
    // Blocked storage: membership lasts only for this page view.
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: m }));
}

export const NICKNAME = /^[A-Za-z0-9][A-Za-z0-9 _-]{2,23}$/;

const ADJ = ["Quiet", "Swift", "Steady", "Brave", "Curious", "Patient", "Sharp", "Calm", "Bold", "Clever", "Lucky", "Humble"];
const NOUN = ["Falcon", "Otter", "Fox", "Owl", "Lynx", "Heron", "Badger", "Wolf", "Panda", "Raven", "Tiger", "Koala"];
export function randomNickname(): string {
  const r = (n: number) => Math.floor(Math.random() * n);
  return `${ADJ[r(ADJ.length)]} ${NOUN[r(NOUN.length)]} ${10 + r(90)}`;
}

export async function joinRanking(nickname: string, role: TrailRole, done: number, total: number) {
  const res = await rpc<{ id: string; secret: string }>("join_ranking", { p_nickname: nickname.trim(), p_role: role, p_done: done, p_total: total });
  if (res.ok) write({ id: res.data.id, secret: res.data.secret, nickname: nickname.trim() });
  return res;
}

export async function pushProgress(m: Member, role: TrailRole, done: number, total: number) {
  const res = await rpc<boolean>("update_ranking", { p_id: m.id, p_secret: m.secret, p_nickname: m.nickname, p_role: role, p_done: done, p_total: total });
  // Unknown id (removed after 180 days idle, or deleted): forget it locally.
  if (res.ok && res.data === false) write(null);
  return res;
}

export async function leaveRanking(m: Member) {
  const res = await rpc<boolean>("leave_ranking", { p_id: m.id, p_secret: m.secret });
  if (res.ok) write(null);
  return res;
}

export const loadBoard = (role: TrailRole) => rpc<BoardRow[]>("leaderboard", { p_role: role });
export const loadPosition = (m: Member, role: TrailRole) => rpc<number | null>("ranking_position", { p_id: m.id, p_role: role });

export function useMember() {
  const [member, setMember] = useState<Member | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setMember(read());
    setReady(true);
    const sync = (e: Event) => setMember(e instanceof CustomEvent ? (e.detail as Member | null) : read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const leave = useCallback(async () => (member ? leaveRanking(member) : null), [member]);
  return { member, ready, leave };
}
