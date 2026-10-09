"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Send,
  MapPin,
  Clock,
  Code,
  Layers,
  GitBranch,
  Cpu,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const STAT_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  Layers,
  GitBranch,
  Cpu,
  Code,
};

export interface HeroHeaderProps {
  className?: string;
}

export function HeroHeader({ className = "" }: HeroHeaderProps) {
  const [imageError, setImageError] = useState(false);
  const [timeString, setTimeString] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      const ist = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTimeString(`${ist} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      e.preventDefault();
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`space-y-8 mt-14 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="space-y-8">
          {/* Avatar + Status */}
          <div className="relative inline-block">
            <div className="h-24 w-24 bg-sky-200 dark:bg-amber-300 rounded-full flex items-center justify-center overflow-hidden relative group cursor-pointer shadow-md">
              {!imageError ? (
                <img
                  src={PORTFOLIO_DATA.identity.avatarUrl}
                  alt={PORTFOLIO_DATA.identity.name}
                  className="w-24 h-24 object-cover relative z-10 transition-transform duration-300 group-hover:scale-105"
                  onError={() => setImageError(true)}
                />
              ) : (
                <span className="text-2xl font-bold font-heading text-neutral-900 select-none">
                  {PORTFOLIO_DATA.identity.initials}
                </span>
              )}
            </div>

            {/* Status Indicator - positioned at bottom right of avatar */}
            <div className="absolute -bottom-1 left-16 z-20">
              <div
                className="group/status flex items-center p-1 rounded-full bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 transition-all duration-300 ease-out hover:pr-3 cursor-default shadow-xs"
                role="status"
                aria-label={PORTFOLIO_DATA.bento.status}
              >
                {/* Dot - Always visible, fixed size */}
                <div className="relative flex h-6 w-6 items-center justify-center shrink-0">
                  <span className="absolute inline-flex h-3.5 w-3.5 animate-ping rounded-full opacity-30 bg-green-500" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </div>

                {/* Text - Expands smoothly */}
                <div className="max-w-0 group-hover/status:max-w-[220px] overflow-hidden transition-all duration-500 ease-out">
                  <span className="block pl-1.5 pr-1 text-xs font-semibold whitespace-nowrap opacity-0 -translate-x-2 group-hover/status:opacity-100 group-hover/status:translate-x-0 transition-all duration-500 delay-75 text-green-600 dark:text-green-400">
                    {PORTFOLIO_DATA.bento.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.15]">
            <span className="block text-neutral-900 dark:text-white">
              Hi, I&apos;m Mayank{" "}
              <span className="text-neutral-400 dark:text-neutral-500 font-normal">
                —
              </span>
            </span>
            <span className="block text-neutral-500 dark:text-neutral-400 font-medium">
              A Full-Stack Developer.
            </span>
          </h1>

          {/* Tagline with embedded badges */}
          <p className="text-base sm:text-lg leading-8 sm:leading-relaxed text-neutral-600 dark:text-neutral-400 py-1">
            I build modern, interactive web applications using{" "}
            <span className="bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white border-black/20 dark:border-white/30 text-xs sm:text-sm font-semibold border-2 border-dashed rounded-md px-2 py-0.5 inline-flex items-center gap-1.5 mx-1 my-0.5 align-middle">
              <svg
                viewBox="0 0 128 128"
                className="size-4 shrink-0 inline-flex"
                aria-hidden="true"
              >
                <path fill="#fff" d="M22.67 47h99.67v73.67H22.67z" />
                <path
                  fill="#007acc"
                  d="M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 01.12-5.17C29.08 59 39 59 51 59h21.83z"
                />
              </svg>
              TypeScript
            </span>
            ,{" "}
            <span className="bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white border-black/20 dark:border-white/30 text-xs sm:text-sm font-semibold border-2 border-dashed rounded-md px-2 py-0.5 inline-flex items-center gap-1.5 mx-1 my-0.5 align-middle">
              <svg
                viewBox="0 0 128 128"
                className="size-4 shrink-0 inline-flex"
                aria-hidden="true"
              >
                <g fill="#61DAFB">
                  <circle cx="64" cy="64" r="11.4" />
                  <path d="M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2.1 13.2.2 22.5 6.6 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zM92.5 14.7c4.1 2.4 5.5 9.8 3.8 20.3-.3 2.1-.8 4.3-1.4 6.6-5.2-1.2-10.7-2-16.5-2.5-3.4-4.8-6.9-9.1-10.4-13 7.4-7.3 14.9-12.3 21-12.3 1.3 0 2.5.3 3.5.9zM81.3 74c-1.8 3.2-3.9 6.4-6.1 9.6-3.7.3-7.4.4-11.2.4-3.9 0-7.6-.1-11.2-.4-2.2-3.2-4.2-6.4-6-9.6-1.9-3.3-3.7-6.7-5.3-10 1.6-3.3 3.4-6.7 5.3-10 1.8-3.2 3.9-6.4 6.1-9.6 3.7-.3 7.4-.4 11.2-.4 3.9 0 7.6.1 11.2.4 2.2 3.2 4.2 6.4 6 9.6 1.9 3.3 3.7 6.7 5.3 10-1.7 3.3-3.4 6.6-5.3 10zm8.3-3.3c1.5 3.5 2.7 6.9 3.8 10.3-3.4.8-7 1.4-10.8 1.9 1.2-1.9 2.5-3.9 3.6-6 1.2-2.1 2.3-4.2 3.4-6.2zM64 97.8c-2.4-2.6-4.7-5.4-6.9-8.3 2.3.1 4.6.2 6.9.2 2.3 0 4.6-.1 6.9-.2-2.2 2.9-4.5 5.7-6.9 8.3zm-18.6-15c-3.8-.5-7.4-1.1-10.8-1.9 1.1-3.3 2.3-6.8 3.8-10.3 1.1 2 2.2 4.1 3.4 6.1 1.2 2.2 2.4 4.1 3.6 6.1zm-7-25.5c-1.5-3.5-2.7-6.9-3.8-10.3 3.4-.8 7-1.4 10.8-1.9-1.2 1.9-2.5 3.9-3.6 6-1.2 2.1-2.3 4.2-3.4 6.2zM64 30.2c2.4 2.6 4.7 5.4 6.9 8.3-2.3-.1-4.6-.2-6.9-.2-2.3 0-4.6.1-6.9.2 2.2-2.9 4.5-5.7 6.9-8.3zm22.2 21l-3.6-6c3.8.5 7.4 1.1 10.8 1.9-1.1 3.3-2.3 6.8-3.8 10.3-1.1-2.1-2.2-4.2-3.4-6.2zM31.7 35c-1.7-10.5-.3-17.9 3.8-20.3 1-.6 2.2-.9 3.5-.9 6 0 13.5 4.9 21 12.3-3.5 3.8-7 8.2-10.4 13-5.8.5-11.3 1.4-16.5 2.5-.6-2.3-1-4.5-1.4-6.6zM7 64c0-4.7 5.7-9.7 15.7-13.4 2-.8 4.2-1.5 6.4-2.1 1.6 5 3.6 10.3 6 15.6-2.4 5.3-4.5 10.5-6 15.5C15.3 75.6 7 69.6 7 64zm28.5 49.3c-4.1-2.4-5.5-9.8-3.8-20.3.3-2.1.8-4.3 1.4-6.6 5.2 1.2 10.7 2 16.5 2.5 3.4 4.8 6.9 9.1 10.4 13-7.4 7.3-14.9 12.3-21 12.3-1.3 0-2.5-.3-3.5-.9zM96.3 93c1.7 10.5.3 17.9-3.8 20.3-1 .6-2.2.9-3.5.9-6 0-13.5-4.9-21-12.3 3.5-3.8 7-8.2 10.4-13 5.8-.5 11.3-1.4 16.5-2.5.6 2.3 1 4.5 1.4 6.6zm9-15.6c-2 .8-4.2 1.5-6.4 2.1-1.6-5-3.6-10.3-6-15.6 2.4-5.3 4.5-10.5 6-15.5 13.8 4 22.1 10 22.1 15.6 0 4.7-5.8 9.7-15.7 13.4z" />
                </g>
              </svg>
              React
            </span>
            ,{" "}
            <span className="bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white border-black/20 dark:border-white/30 text-xs sm:text-sm font-semibold border-2 border-dashed rounded-md px-2 py-0.5 inline-flex items-center gap-1.5 mx-1 my-0.5 align-middle">
              <svg
                viewBox="0 0 128 128"
                className="size-4 shrink-0 inline-flex"
                aria-hidden="true"
              >
                <circle cx="64" cy="64" r="64" fill="#000" />
                <path
                  fill="url(#hh-next-a)"
                  d="M106.317 112.014 49.167 38.4H38.4v51.179h8.614v-40.24l52.54 67.884a64.216 64.216 0 0 0 6.763-5.209z"
                />
                <path fill="url(#hh-next-b)" d="M81.778 38.4h8.533v51.2h-8.533z" />
                <defs>
                  <linearGradient
                    id="hh-next-a"
                    x1="109"
                    x2="144.5"
                    y1="116.5"
                    y2="160.5"
                    gradientTransform="scale(.71111)"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#fff" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="hh-next-b"
                    x1="121"
                    x2="120.799"
                    y1="54"
                    y2="106.875"
                    gradientTransform="scale(.71111)"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#fff" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              Next.js
            </span>
            ,{" "}
            <span className="bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white border-black/20 dark:border-white/30 text-xs sm:text-sm font-semibold border-2 border-dashed rounded-md px-2 py-0.5 inline-flex items-center gap-1.5 mx-1 my-0.5 align-middle">
              <svg
                viewBox="0 0 32 32"
                className="size-4 shrink-0 inline-flex fill-[#8cc84b]"
                aria-hidden="true"
              >
                <path d="M14.656.427c.8-.453 1.82-.455 2.6 0L29.2 7.16c.747.42 1.247 1.253 1.24 2.114v13.5c.005.897-.544 1.748-1.332 2.16l-11.88 6.702a2.6 2.6 0 0 1-2.639-.073l-3.565-2.06c-.243-.145-.516-.26-.688-.495.152-.204.422-.23.642-.32.496-.158.95-.4 1.406-.656.115-.08.256-.05.366.022l3.04 1.758c.217.125.437-.04.623-.145l11.665-6.583c.144-.07.224-.222.212-.38V9.334c.016-.18-.087-.344-.25-.417L16.19 2.244a.41.41 0 0 0-.465-.001L3.892 8.93c-.16.073-.27.235-.25.415v13.37c-.014.158.07.307.215.375l3.162 1.785c.594.32 1.323.5 1.977.265a1.5 1.5 0 0 0 .971-1.409l.003-13.29c-.014-.197.172-.36.363-.34h1.52c.2-.005.357.207.33.405L12.18 23.88c.001 1.188-.487 2.48-1.586 3.063-1.354.7-3.028.553-4.366-.12l-3.4-1.88c-.8-.4-1.337-1.264-1.332-2.16v-13.5a2.46 2.46 0 0 1 1.282-2.141L14.656.427z" />
              </svg>
              Node.js
            </span>
            , and{" "}
            <span className="bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white border-black/20 dark:border-white/30 text-xs sm:text-sm font-semibold border-2 border-dashed rounded-md px-2 py-0.5 inline-flex items-center gap-1.5 mx-1 my-0.5 align-middle">
              <svg
                viewBox="0 0 25.6 25.6"
                className="size-4 shrink-0 inline-flex fill-[#336791]"
                aria-hidden="true"
              >
                <path d="M23.535 15.6c-2.89.596-3.1-.383-3.1-.383 3.053-4.53 4.33-10.28 3.228-11.687-3.004-3.84-8.205-2.023-8.292-1.976l-.028.005a10.31 10.31 0 0 0-1.929-.201c-1.308-.02-2.3.343-3.054.914 0 0-9.278-3.822-8.846 4.807.092 1.836 2.63 13.9 5.66 10.25C8.29 15.987 9.36 14.86 9.36 14.86c.53.353 1.167.533 1.834.468l.052-.044a2.02 2.02 0 0 0 .021.518c-.78.872-.55 1.025-2.11 1.346-1.578.325-.65.904-.046 1.056.734.184 2.432.444 3.58-1.162l-.046.183c.306.245.52 1.593.484 2.815s-.06 2.06.18 2.716.48 2.13 2.53 1.7c1.713-.367 2.6-1.32 2.725-2.906.088-1.128.286-.962.3-1.97l.16-.478c.183-1.53.03-2.023 1.085-1.793l.257.023c.777.035 1.794-.125 2.39-.402 1.285-.596 2.047-1.592.78-1.33z" />
              </svg>
              PostgreSQL
            </span>
            , with a strong emphasis on clean UI,{" "}
            <span className="text-neutral-900 dark:text-white font-medium">
              Performance
            </span>
            , and{" "}
            <span className="text-neutral-900 dark:text-white font-medium">
              User Experience
            </span>
            .
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mt-6">
        <a
          href={PORTFOLIO_DATA.identity.resumeUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800 transition-all duration-300 border border-neutral-700 shadow-xs cursor-pointer group active:scale-95"
        >
          <FileText
            size={16}
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          />
          <span>Resume / CV</span>
        </a>
        <a
          href="#contact"
          onClick={handleContactClick}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 dark:bg-white dark:hover:bg-neutral-100 text-sm font-medium text-neutral-900 dark:text-neutral-950 transition-all duration-300 border border-neutral-300 dark:border-neutral-200 shadow-xs cursor-pointer group active:scale-95"
        >
          <Send
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span>Get in touch</span>
        </a>
      </div>

      {/* Social Links Row */}
      <div className="mt-8 flex items-center gap-3 text-neutral-500 dark:text-neutral-400">
        <a
          href={PORTFOLIO_DATA.contact.socials.x.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 -m-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200"
          aria-label="X (Twitter)"
          title="X (Twitter)"
        >
          <svg viewBox="0 0 256 256" className="size-5 fill-current">
            <path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z" />
          </svg>
        </a>

        <a
          href={PORTFOLIO_DATA.contact.socials.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 -m-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <svg viewBox="0 0 256 256" className="size-5 fill-current">
            <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
          </svg>
        </a>

        <a
          href={PORTFOLIO_DATA.contact.socials.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 -m-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200"
          aria-label="GitHub"
          title="GitHub"
        >
          <svg viewBox="0 0 256 256" className="size-5 fill-current">
            <path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z" />
          </svg>
        </a>

        <a
          href={`mailto:${PORTFOLIO_DATA.contact.email}`}
          className="p-1.5 -m-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200"
          aria-label="Email"
          title="Email"
        >
          <svg viewBox="0 0 256 256" className="size-5 fill-current">
            <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
          </svg>
        </a>
      </div>

      {/* 4-column Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PORTFOLIO_DATA.stats.map((stat, idx) => {
          const StatIcon = STAT_ICONS[stat.iconName] ?? Layers;
          return (
            <div
              key={stat.label}
              className="bg-white/80 dark:bg-[#111111]/80 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 hover:bg-neutral-50 dark:hover:bg-[#161616] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group cursor-default shadow-xs"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <StatIcon
                size={18}
                className="text-neutral-500 dark:text-neutral-400 group-hover:scale-110 mb-2 transition-transform duration-300 group-hover:text-neutral-900 dark:group-hover:text-white"
              />
              <div className="text-2xl font-bold text-neutral-900 dark:text-white mb-1 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3-column Bento Status Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Location Widget */}
        <a
          href={PORTFOLIO_DATA.identity.locationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-1 bg-white/80 dark:bg-[#111111]/80 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 flex flex-col justify-between min-h-[5.5rem] hover:bg-neutral-50 dark:hover:bg-[#161616] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group cursor-pointer shadow-xs"
          title="View on Google Maps"
        >
          <MapPin
            size={18}
            className="text-neutral-500 dark:text-neutral-400 group-hover:text-emerald-500 transition-colors"
          />
          <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
            {PORTFOLIO_DATA.bento.location}
          </span>
        </a>

        {/* Live IST Clock Widget */}
        <div className="col-span-1 bg-white/80 dark:bg-[#111111]/80 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 flex flex-col justify-between min-h-[5.5rem] hover:bg-neutral-50 dark:hover:bg-[#161616] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group cursor-default shadow-xs">
          <Clock
            size={18}
            className="text-neutral-500 dark:text-neutral-400 group-hover:text-amber-500 transition-colors"
          />
          <span
            className="text-sm font-medium text-neutral-800 dark:text-neutral-200 transition-colors font-mono tabular-nums"
            suppressHydrationWarning
          >
            {mounted && timeString ? timeString : "12:00:00 PM IST"}
          </span>
        </div>

        {/* Current Focus Widget */}
        <div className="col-span-2 bg-white/80 dark:bg-[#111111]/80 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 flex items-center justify-between gap-4 hover:bg-neutral-50 dark:hover:bg-[#161616] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group cursor-default shadow-xs">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center shrink-0">
              <div className="absolute -inset-1 bg-green-500/20 rounded-full animate-ping" />
              <div className="h-2 w-2 bg-green-500 rounded-full relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] sm:text-xs text-neutral-500 dark:text-neutral-400 font-semibold uppercase tracking-wider">
                Current Focus
              </span>
              <span className="text-sm font-semibold text-neutral-900 dark:text-white transition-colors">
                {PORTFOLIO_DATA.bento.currentFocus}
              </span>
            </div>
          </div>
          <Code
            size={18}
            className="text-neutral-500 dark:text-neutral-400 group-hover:text-sky-500 transition-colors shrink-0"
          />
        </div>
      </div>
    </header>
  );
}

export default HeroHeader;
