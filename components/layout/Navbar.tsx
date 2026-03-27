"use client";

import Link from "next/link";
import { useState } from "react";

type NavGroup = {
  title: string;
  links: { href: string; label: string }[];
};

const navGroups: NavGroup[] = [
  {
    title: "Город",
    links: [
      { href: "/afisha", label: "Афиша" },
      { href: "/events", label: "События" },
      { href: "/stories", label: "Эхо-истории" },
      { href: "/voice", label: "Голос города" },
      { href: "/neighbors", label: "Соседи" },
    ],
  },
  {
    title: "Сообщества",
    links: [
      { href: "/clubs", label: "Клубы" },
      { href: "/fair", label: "Ярмарка мастеров" },
      { href: "/verified", label: "Проверенные услуги" },
    ],
  },
  {
    title: "Помощь",
    links: [
      { href: "/help", label: "Помощь рядом" },
      { href: "/corporate", label: "Корпоративное волонтёрство" },
      { href: "/animals", label: "Помощь животным" },
      { href: "/ecology", label: "Экология" },
      { href: "/appeals", label: "Обращения" },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="text-lg font-bold text-primary" onClick={() => setOpen(false)}>
          Эхо Чернушки
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Основная навигация">
          {navGroups.map((group) => (
            <div key={group.title} className="group relative">
              <button type="button" className="text-sm font-medium text-stone-700 transition hover:text-primary">
                {group.title}
              </button>
              <div className="invisible absolute left-0 top-8 min-w-56 rounded-xl border border-stone-200 bg-white p-2 opacity-0 shadow-card transition-all group-hover:visible group-hover:opacity-100">
                {group.links.map((link) => (
                  <Link key={link.href} href={link.href} className="block rounded-lg px-3 py-2 text-sm text-stone-700 transition hover:bg-stone-100 hover:text-primary">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Открыть меню"
        >
          <span className="block h-0.5 w-5 bg-stone-700" />
          <span className="mt-1.5 block h-0.5 w-5 bg-stone-700" />
          <span className="mt-1.5 block h-0.5 w-5 bg-stone-700" />
        </button>
      </div>

      <div className={`${open ? "max-h-[70vh]" : "max-h-0"} overflow-hidden border-t border-stone-200 transition-all md:hidden`}>
        <div className="space-y-4 px-4 py-4">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-500">{group.title}</p>
              <div className="space-y-1">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-100"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
