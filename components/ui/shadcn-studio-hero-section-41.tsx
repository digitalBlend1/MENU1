"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type NavigationSection = {
  title: string;
  href: string;
};

export type MenuData = {
  id: number;
  img: string;
  imgAlt: string;
  userComment: string;
  userAvatar: string;
  /** Opcionales: enriquecen la tarjeta del plato y la reseña. */
  name?: string;
  description?: string;
  price?: string;
  userName?: string;
  userRole?: string;
};

export type StatItem = { value: string; label: string };

type HeroSection41Props = {
  navigationData: NavigationSection[];
  menudata: MenuData[];
  stats?: StatItem[];
  /** Milisegundos entre platos. 0 desactiva el avance automático. */
  autoplayMs?: number;
  className?: string;
};

const SWIPE_THRESHOLD = 50;

export default function HeroSection41({
  navigationData,
  menudata,
  stats,
  autoplayMs = 5000,
  className,
}: HeroSection41Props) {
  const [index, setIndex] = React.useState(0);
  const [hover, setHover] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [dragX, setDragX] = React.useState(0);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const startX = React.useRef<number | null>(null);
  const wheelLock = React.useRef(false);
  const count = menudata.length;
  const paused = hover || dragging;

  React.useEffect(() => {
    if (!autoplayMs || paused || count < 2) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % count), autoplayMs);
    return () => window.clearInterval(t);
  }, [autoplayMs, paused, count, index]);

  const go = React.useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count),
    [count],
  );

  if (count === 0) return null;
  const active = menudata[index] ?? menudata[0];

  /* ---------- deslizar / arrastrar ---------- */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    setDragX(e.clientX - startX.current);
  };
  const endDrag = () => {
    if (startX.current === null) return;
    if (Math.abs(dragX) > SWIPE_THRESHOLD) go(dragX < 0 ? 1 : -1);
    startX.current = null;
    setDragX(0);
    setDragging(false);
  };
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Solo gesto horizontal (trackpad / mouse lateral); el scroll vertical sigue moviendo la página.
    if (Math.abs(e.deltaX) < 30 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
    if (wheelLock.current) return;
    wheelLock.current = true;
    go(e.deltaX > 0 ? 1 : -1);
    window.setTimeout(() => (wheelLock.current = false), 600);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const accent = "oklch(0.78 0.15 65)";

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-[oklch(0.17_0.02_60)] text-[oklch(0.97_0.01_80)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[45%] -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.45_0.12_55/0.55),transparent)] lg:left-[72%] lg:size-[64rem]"
      />

      {/* navegación */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-10 sm:py-6">
        <a href="#" className="text-xl font-semibold tracking-wide">
          Sabor<span style={{ color: accent }}>.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navigationData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {item.title}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-full border border-white/20 px-4 py-2 text-sm md:hidden"
          aria-expanded={menuOpen}
          aria-controls="hero41-mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
      </header>

      {menuOpen && (
        <nav
          id="hero41-mobile-nav"
          className="relative z-20 mx-5 mb-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur md:hidden"
        >
          {navigationData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-white/85 hover:bg-white/10"
            >
              {item.title}
            </a>
          ))}
        </nav>
      )}

      <div
        className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-2 outline-none sm:px-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-14"
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-roledescription="carrusel"
        aria-label="Platos del menú"
      >
        {/* ---------- texto ---------- */}
        <div className="order-2 space-y-7 lg:order-1 lg:space-y-9">
          <div className="space-y-4 sm:space-y-5">
            <p className="text-xs uppercase tracking-[0.3em]" style={{ color: accent }}>
              Cocina de autor
            </p>
            <h1 className="text-balance text-[2.6rem] font-semibold leading-[1.03] tracking-tight sm:text-6xl xl:text-7xl">
              Cada plato, una pequeña celebración.
            </h1>
            <p className="max-w-md text-base text-white/65 sm:text-lg">
              Ingredientes de temporada, fuego lento y una mesa donde quedarse un rato más.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="rounded-full px-7 py-3.5 text-sm font-medium text-[oklch(0.2_0.03_60)] transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: accent }}
            >
              Reservar mesa
            </a>
            <a
              href="#"
              className="rounded-full border border-white/25 px-7 py-3.5 text-sm transition-colors hover:bg-white/10"
            >
              Ver la carta
            </a>
          </div>

          {/* reseña */}
          <figure
            key={`review-${active.id}-${index}`}
            className="flex max-w-md animate-in fade-in slide-in-from-bottom-2 items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur duration-500"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.userAvatar}
              alt=""
              className="size-12 shrink-0 rounded-full object-cover"
            />
            <div className="space-y-1.5">
              <div className="flex gap-0.5" aria-label="5 de 5 estrellas" style={{ color: accent }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
                    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-white/85">
                “{active.userComment}”
              </blockquote>
              {active.userName && (
                <figcaption className="text-xs text-white/50">
                  {active.userName}
                  {active.userRole ? ` · ${active.userRole}` : ""}
                </figcaption>
              )}
            </div>
          </figure>
        </div>

        {/* ---------- plato ---------- */}
        <div className="order-1 flex flex-col items-center gap-5 sm:gap-7 lg:order-2">
          <div
            className={cn(
              "relative aspect-square w-full max-w-[22rem] touch-pan-y select-none sm:max-w-[30rem] lg:max-w-[36rem]",
              dragging ? "cursor-grabbing" : "cursor-grab",
            )}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
            onWheel={onWheel}
          >
            {menudata.map((m, i) => {
              const isActive = i === index;
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`${m.id}-${i}`}
                  src={m.img}
                  alt={m.imgAlt}
                  draggable={false}
                  aria-hidden={!isActive}
                  style={
                    isActive
                      ? {
                          transform: `translateX(${dragX}px) rotate(${dragX / 25}deg)`,
                          opacity: dragging ? Math.max(0.35, 1 - Math.abs(dragX) / 500) : 1,
                        }
                      : undefined
                  }
                  className={cn(
                    "absolute inset-0 size-full object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.55)]",
                    dragging && isActive ? "" : "transition-all duration-700 ease-out",
                    isActive ? "" : "pointer-events-none -rotate-12 scale-90 opacity-0",
                  )}
                />
              );
            })}
          </div>

          {/* tarjeta del plato */}
          {(active.name || active.price) && (
            <div
              key={`info-${active.id}-${index}`}
              className="flex w-full max-w-md animate-in fade-in slide-in-from-bottom-2 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur duration-500"
            >
              <div className="min-w-0">
                {active.name && <p className="truncate text-lg font-semibold">{active.name}</p>}
                {active.description && (
                  <p className="mt-0.5 line-clamp-2 text-sm text-white/60">{active.description}</p>
                )}
              </div>
              {active.price && (
                <span
                  className="shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold text-[oklch(0.2_0.03_60)]"
                  style={{ backgroundColor: accent }}
                >
                  {active.price}
                </span>
              )}
            </div>
          )}

          {/* selector */}
          <div className="flex w-full items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Plato anterior"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {menudata.map((m, i) => (
                <button
                  key={`${m.id}-${i}`}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ver plato ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    "size-11 overflow-hidden rounded-full border-2 bg-white/5 p-1 transition-all sm:size-12",
                    i === index ? "scale-110" : "border-transparent opacity-60 hover:opacity-100",
                  )}
                  style={i === index ? { borderColor: accent } : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.img} alt="" draggable={false} className="size-full object-contain" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Plato siguiente"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <p className="text-xs tracking-widest text-white/45 sm:hidden">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · desliza para cambiar
          </p>
        </div>
      </div>

      {/* franja de cifras */}
      {stats && stats.length > 0 && (
        <div className="border-t border-white/10 bg-black/20">
          <dl className="mx-auto grid max-w-7xl grid-cols-3 gap-4 px-5 py-6 text-center sm:px-10 sm:py-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-semibold sm:text-4xl" style={{ color: accent }}>
                  {s.value}
                </dd>
                <p className="mt-1 text-[0.7rem] uppercase tracking-widest text-white/55 sm:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
