"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Award, Star, Trophy, Newspaper } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { publications, underReview } from "@/lib/data";
import type { Publication } from "@/lib/data";

const DEFAULT_THUMB = "/images/publications/2026_tvcg.png";
const venueColor = "text-teal-600";

const awardIcon = {
  "Best Paper Award":                    <Trophy size={11} />,
  "Best Paper Nomination":               <Star size={11} />,
  "Best Paper Honorable Mention Award":   <Award size={11} />,
  "Best Poster Honorable Mention Award":  <Award size={11} />,
};
const awardStyle = {
  "Best Paper Award":                    "badge-coral",
  "Best Paper Nomination":               "badge-gold",
  "Best Paper Honorable Mention Award":   "badge-gold",
  "Best Poster Honorable Mention Award":  "badge-gold",
};
const awardEmoji = {
  "Best Paper Award":                    "🏆",
  "Best Paper Nomination":               "🏅",
  "Best Paper Honorable Mention Award":   "🏅",
  "Best Poster Honorable Mention Award":  "🏅",
};

const typeTag: Record<string, { label: string; cls: string }> = {
  journal:    { label: "Journal",    cls: "bg-sky-50 text-sky-700 ring-sky-100" },
  conference: { label: "Conference", cls: "bg-teal-50 text-teal-700 ring-teal-100" },
  demo:       { label: "Demo",       cls: "bg-violet-50 text-violet-600 ring-violet-100" },
  poster:     { label: "Poster",     cls: "bg-indigo-50 text-indigo-600 ring-indigo-100" },
  workshop:   { label: "Workshop",   cls: "bg-slate-100 text-slate-500 ring-slate-200" },
};

function PubThumb({ src }: { src: string }) {
  const [err, setErr] = useState(false);
  return (
    <div className="w-full sm:w-52 shrink-0 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 aspect-video">
      {!err ? (
        <Image src={src} alt="" width={208} height={117} className="w-full h-full object-cover" onError={() => setErr(true)} />
      ) : (
        <div className="w-full h-full bg-slate-200" />
      )}
    </div>
  );
}

function TextThumb({ text }: { text: string }) {
  return (
    <div className="w-full sm:w-52 shrink-0 rounded-lg overflow-hidden border border-teal-100 aspect-video bg-gradient-to-br from-teal-50 via-white to-coral-50 flex flex-col items-center justify-center gap-1">
      <span className="text-3xl leading-none" aria-hidden>📄</span>
      <span className="text-sm font-bold uppercase tracking-[0.12em] text-teal-600">{text}</span>
    </div>
  );
}

function PubItem({ pub, index }: { pub: Publication; index: number }) {
  const thumb = pub.thumbnail ?? DEFAULT_THUMB;
  return (
    <AnimatedSection delay={index * 0.04}>
      <div className="flex flex-col sm:flex-row gap-4 py-5 border-b border-slate-100 last:border-0 hover:bg-slate-50/50 -mx-4 px-4 rounded-xl transition-colors">
        {pub.thumbnailText && !pub.thumbnail ? <TextThumb text={pub.thumbnailText} /> : <PubThumb src={thumb} />}
        <div className="flex-1 min-w-0">
          {(typeTag[pub.type] || pub.award) && (
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              {typeTag[pub.type] && (
                <span className={`inline-flex items-center px-1.5 py-0.5 rounded ring-1 ring-inset text-[10px] font-semibold uppercase tracking-[0.07em] ${typeTag[pub.type].cls}`}>
                  {typeTag[pub.type].label}
                </span>
              )}
              {pub.award && (
                <span className={`badge ${awardStyle[pub.award]}`}>
                  {awardIcon[pub.award]}{pub.award}
                </span>
              )}
            </div>
          )}
          <div className="mb-1.5 group/row">
            {pub.slug ? (
              <>
                <Link href={`/publications/${pub.slug}`}
                  className="font-semibold text-base text-slate-900 hover:text-teal-600 transition-colors leading-snug"
                >
                  {pub.award && <span className="mr-1.5" title={pub.award}>{awardEmoji[pub.award]}</span>}
                  {pub.title}
                </Link>
                {pub.doi && (
                  <a href={pub.doi} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center ml-1.5 opacity-0 group-hover/row:opacity-40 hover:!opacity-100 transition-opacity text-slate-400 hover:text-teal-600"
                  >
                    <ExternalLink size={12} />
                  </a>
                )}
              </>
            ) : pub.doi ? (
              <a href={pub.doi} target="_blank" rel="noopener noreferrer"
                className="group/link font-semibold text-base text-slate-900 hover:text-teal-600 transition-colors leading-snug"
              >
                {pub.award && <span className="mr-1.5" title={pub.award}>{awardEmoji[pub.award]}</span>}
                {pub.title}
                <ExternalLink size={12} className="inline ml-1.5 opacity-0 group-hover/link:opacity-50 transition-opacity" />
              </a>
            ) : (
              <span className="font-semibold text-base text-slate-900 leading-snug">
                {pub.award && <span className="mr-1.5" title={pub.award}>{awardEmoji[pub.award]}</span>}
                {pub.title}
              </span>
            )}
          </div>
          <p className="text-base text-slate-500 mb-1.5">{pub.authors}{pub.authorNote && <span className="ml-2 text-xs text-slate-400">({pub.authorNote})</span>}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`font-medium italic text-sm ${venueColor}`}>{pub.venue}</span>
            {pub.note && <span className="badge badge-slate">{pub.note}</span>}
          </div>
          {pub.press && pub.press.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 mr-0.5">
                <Newspaper size={13} />In the news
              </span>
              {pub.press.map((p) => (
                <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:border-teal-300 hover:text-teal-600 hover:bg-teal-50/50 transition-colors"
                >
                  {p.outlet}<ExternalLink size={10} className="opacity-50" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}

function YearSection({ year, pubs }: { year: string | number; pubs: Publication[] }) {
  const paperCount = pubs.filter((p) => p.type === "journal" || p.type === "conference").length;
  const posterCount = pubs.filter((p) => p.type === "poster" || p.type === "workshop" || p.type === "demo").length;
  const countLabel = [
    paperCount > 0 && `${paperCount} paper${paperCount > 1 ? "s" : ""}`,
    posterCount > 0 && `${posterCount} poster${posterCount > 1 ? "s" : ""}`,
  ].filter(Boolean).join(", ");

  return (
    <div className="mb-12">
      <div className="flex items-center gap-4 mb-2">
        <span className="text-2xl font-extrabold text-teal-500 tabular-nums shrink-0">{year}</span>
        <div className="flex-1 h-px bg-slate-200" />
        <span className="text-sm text-slate-400 shrink-0">{countLabel}</span>
      </div>
      {pubs.map((pub, i) => <PubItem key={i} pub={pub} index={i} />)}
    </div>
  );
}

export default function PublicationsPage() {
  const byYear = publications
    .filter((p) => p.year !== "Under Review")
    .reduce<Record<number, Publication[]>>((acc, pub) => {
      const y = pub.year as number;
      if (!acc[y]) acc[y] = [];
      acc[y].push(pub);
      return acc;
    }, {});
  const years = Object.keys(byYear).map(Number).sort((a, b) => b - a);

  return (
    <div className="section-padding">
      <div className="container-main">
        <AnimatedSection className="mb-14">
          <h1 className="section-title mb-3">Publications</h1>
        </AnimatedSection>

        <p className="text-sm text-slate-400 -mt-8 mb-8">
          {underReview.count} more currently under review <span className="text-slate-300">·</span> {underReview.breakdown}
        </p>

{years.map((year) => <YearSection key={year} year={year} pubs={byYear[year]} />)}
      </div>
    </div>
  );
}
