"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { PORTFOLIO_DATA, type EducationItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelLantern } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";
import styles from "./education-section.module.css";

export interface EducationSectionProps {
  className?: string;
  items?: readonly EducationItem[];
  id?: string;
}

// A period ending in 2026 includes the 2025–26 academic year.
function academicYears(period: string) {
  const [start, end] = period.match(/\d{4}/g)?.map(Number) ?? [];
  if (!start || !end || start >= end) return [];
  return Array.from({ length: end - start }, (_, i) => start + i);
}

export function EducationSection({
  className,
  items = PORTFOLIO_DATA.education,
  id = "education",
}: EducationSectionProps) {
  const { play } = useSound();
  const [open, setOpen] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const openNotes = useRef<HTMLDivElement>(null);
  const inView = useInView(shelf, { once: true, amount: 0.1 });

  // On short screens the chosen school can be below the fold. Wait for its
  // final height, or reveal it immediately when motion is disabled.
  useEffect(() => {
    const notes = openNotes.current;
    if (!notes) return;
    const reveal = () => notes.scrollIntoView({ block: "nearest" });
    if (!notes.getAnimations().length) {
      reveal();
      return;
    }
    notes.addEventListener("transitionend", reveal, { once: true });
    return () => notes.removeEventListener("transitionend", reveal);
  }, [open]);

  if (!items.length) return null;

  const schools = items.map((item, index) => ({
    item,
    panelId: `${id}-details-${index}`,
    binding: index % 3,
    years: academicYears(item.period),
  }));
  const collections = schools
    .filter(({ years }) => years.length)
    .sort((a, b) => a.years[0] - b.years[0]);
  const highlighted = preview ?? open;

  function toggle(panelId: string) {
    play(open === panelId ? "close" : "open");
    setOpen(open === panelId ? null : panelId);
  }

  // The same school responds whether you approach it from the shelf or the list.
  function highlight(panelId: string) {
    return {
      "data-highlighted": highlighted === panelId,
      onPointerEnter(event: PointerEvent) {
        if (event.pointerType === "mouse") setPreview(panelId);
      },
      onPointerLeave: () => setPreview(null),
      onFocus(event: FocusEvent) {
        if (event.target.matches(":focus-visible")) setPreview(panelId);
      },
      onBlur: () => setPreview(null),
    };
  }

  return (
    <section id={id} className={cn("scroll-mt-20", className)}>
      <BlurReveal>
        <SectionTitle
          eyebrow="Milestones"
          title="Education"
          icon={<PixelLantern className="h-4 w-2.5" />}
          right={
            collections.length > 0 && (
              <span className="flex items-center gap-2 font-hand text-lg leading-none text-muted-foreground sm:text-xl">
                Pick a book
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 24"
                  className="mt-2 h-6 w-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3c11-3 23 1 24 17m-7-6 7 7 4-9" />
                </svg>
              </span>
            )
          }
        />

        {collections.length > 0 && (
          <div
            ref={shelf}
            className={styles.shelf}
            role="group"
            aria-label="One book per academic year, grouped by school"
            data-visible={inView}
          >
            {collections.map(({ item, years, panelId, binding }) => (
              <button
                key={panelId}
                type="button"
                className={styles.collection}
                data-binding={binding}
                aria-label={`${item.school}, ${item.period}`}
                aria-describedby={open === panelId ? panelId : undefined}
                aria-controls={panelId}
                aria-expanded={open === panelId}
                style={{ flexGrow: years.length }}
                {...highlight(panelId)}
                onMouseEnter={() => play("tick")}
                onClick={() => toggle(panelId)}
              >
                {years.map((year) => (
                  <span
                    key={year}
                    aria-hidden="true"
                    className={styles.volume}
                    style={{ "--order": year - collections[0].years[0] } as CSSProperties}
                  >
                    <span className={styles.spine}>
                      <span>
                        {year}–{String(year + 1).slice(-2)}
                      </span>
                    </span>
                  </span>
                ))}
              </button>
            ))}
          </div>
        )}

        <ol className="mt-3 divide-y-2 divide-dashed divide-[var(--line)]">
          {schools.map(({ item, panelId, binding }) => {
            const expanded = open === panelId;
            return (
              <li
                key={panelId}
                data-binding={binding}
                className={styles.school}
                {...highlight(panelId)}
              >
                <div className={styles.row}>
                  <div className={styles.logo}>
                    <Image
                      src={item.logoUrl}
                      alt=""
                      width={96}
                      height={96}
                      className={cn(
                        "size-full object-contain",
                        item.logoUrl === "/Jain.png" && "scale-[1.85]",
                      )}
                    />
                  </div>
                  <h3 className="font-pixel text-lg font-bold leading-tight max-[359px]:text-base sm:text-xl">
                    <a
                      className="relative z-[1] inline-flex items-center gap-1.5 hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => play("tick")}
                      onClick={() => play("click")}
                    >
                      {item.school}
                      <ArrowUpRight
                        className="size-3.5 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </a>
                  </h3>
                  <p className="text-balance text-sm leading-snug text-muted-foreground">
                    {item.degree}
                  </p>
                  <div
                    className={cn(
                      styles.meta,
                      "mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:mt-0 sm:block sm:text-right",
                    )}
                  >
                    <span className="font-silkscreen text-[var(--ink)]">{item.period}</span>
                    <span className="text-muted-foreground sm:mt-1 sm:block">{item.location}</span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Study details for ${item.school}`}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => toggle(panelId)}
                    className={styles.toggle}
                  >
                    {expanded ? (
                      <Minus aria-hidden="true" size={18} />
                    ) : (
                      <Plus aria-hidden="true" size={18} />
                    )}
                  </button>
                </div>
                <div
                  ref={expanded ? openNotes : null}
                  id={panelId}
                  className={styles.notes}
                  aria-hidden={!expanded}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-sm leading-relaxed text-foreground/85 sm:pr-10">
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </BlurReveal>
    </section>
  );
}

export default EducationSection;
