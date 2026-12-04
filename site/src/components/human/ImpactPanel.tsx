"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, GitCommitHorizontal, Target } from "lucide-react";
import { T } from "@/components/T";
import { homeCopy } from "@/content/ui-copy";

// Public goal as a "build in public" panel: count-up and a liquid progress bar when it enters the screen.
export function ImpactPanel({ placed, newDevs, promoted, target }: { placed: number; newDevs: number; promoted: number; target: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0); // 0..1 animation progress
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(1);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / 1400);
          setT(1 - Math.pow(1 - p, 3));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const pct = Math.min(100, Math.round((placed / target) * 100));
  const n = (v: number) => Math.round(v * t);
  const stats = [
    { v: placed, l: homeCopy.statPlaced },
    { v: newDevs, l: homeCopy.statNew },
    { v: promoted, l: homeCopy.statPromoted },
  ];
  const log = [
    { h: "a3f9c1e", tag: homeCopy.logPlaced, text: homeCopy.logPlacedText, c: "text-emerald-300" },
    { h: "+2", tag: homeCopy.logPlaced, text: homeCopy.logPlacedMore, c: "text-emerald-300" },
  ];

  return (
    <div ref={ref} className="spot bento grid gap-7 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" style={{ "--glow": "#10B981" } as React.CSSProperties}>
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] font-semibold uppercase tracking-wide text-slate-600">
          <span className="inline-flex items-center gap-2">
            <Target className="size-[18px] text-mission" strokeWidth={1.75} aria-hidden="true" />
            <T t={homeCopy.goalHeader} />
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <T t={homeCopy.inProgress} />
          </span>
        </div>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-mono text-[clamp(56px,9vw,92px)] font-bold leading-none tracking-tighter text-ink tabular-nums">
            {n(placed)}<span className="text-slate-500"> / {target}</span>
          </span>
          <span className="text-slate-600"><T t={homeCopy.placed} /></span>
        </p>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={target}
          aria-valuenow={placed}
          aria-label={`${placed} / ${target}`}
          className="relative mt-5 h-3 overflow-hidden rounded-full bg-[#1E1E23] shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"
        >
          <div
            className="shimmer absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.6)]"
            style={{ width: `${Math.max(pct, 3) * t}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[12px] text-slate-500">
          <span>0</span>
          <span>{n(pct)}% <T t={homeCopy.ofGoal} /></span>
          <span>{target}</span>
        </div>
        <p className="mt-5 text-[15px] leading-relaxed text-slate-600"><T t={homeCopy.placementText} /></p>
        <a href="#contato" className="group mt-4 inline-flex min-h-11 w-fit items-center gap-2 font-bold text-mission focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <T t={homeCopy.refer} />
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
        <a href="/artigos/do-layoff-a-lideranca/" className="group inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-slate-600 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <T t={homeCopy.flowLink} />
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
      <div className="flex flex-col gap-3">
        <dl className="grid grid-cols-3 gap-2.5">
          {stats.map((s) => (
            <div key={s.l.pt} className="flex flex-col-reverse justify-end gap-1.5 rounded-2xl border border-white/10 bg-[#0E0E11] p-3.5">
              <dt className="text-[12.5px] leading-snug text-slate-500"><T t={s.l} /></dt>
              <dd className="font-mono text-[28px] font-bold leading-none text-ink tabular-nums">{n(s.v)}</dd>
            </div>
          ))}
        </dl>
        <div className="rounded-2xl border border-white/10 bg-[#0B0B0E] font-mono text-[13px] leading-relaxed">
          <p className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5 text-[11.5px] text-slate-500">
            <GitCommitHorizontal className="size-4" strokeWidth={1.75} aria-hidden="true" />
            git log --oneline
          </p>
          <ul className="py-1">
            {log.map((r) => (
              <li key={r.h} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 px-3.5 py-2.5 sm:grid-cols-[auto_auto_minmax(0,1fr)]">
                <span className="text-amber-400">{r.h}</span>
                <span className={r.c}>[<T t={r.tag} />]</span>
                <span className="col-span-2 text-slate-600 sm:col-span-1"><T t={r.text} /></span>
              </li>
            ))}
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 px-3.5 py-2.5 text-slate-500 sm:grid-cols-[auto_auto_minmax(0,1fr)]">
              <span>-------</span>
              <span>[<T t={homeCopy.logNext} />]</span>
              <span className="col-span-2 sm:col-span-1"><T t={homeCopy.logNextText} /></span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
