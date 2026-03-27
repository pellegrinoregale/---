"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  HandHeart,
  Heart,
  Mic2,
  PawPrint,
  Sparkles,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";

type RevealProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

function RevealSection({ id, className = "", children }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`py-16 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </section>
  );
}

const missionCards = [
  {
    title: "Объединяем",
    text: "Создаём пространство, где люди находят друзей, единомышленников и сообщества по интересам",
    Icon: Users,
  },
  {
    title: "Помогаем",
    text: "Соединяем тех, кому нужна помощь, с теми, кто готов её оказать. Волонтёры, фонды, просто добрые соседи",
    Icon: Heart,
  },
  {
    title: "Развиваем",
    text: "Поддерживаем местных мастеров, предпринимателей и творческих людей. Всё лучшее в городе — в одном месте",
    Icon: TrendingUp,
  },
  {
    title: "Вдохновляем",
    text: "Рассказываем истории жителей, сохраняем память о городе и создаём поводы гордиться Чернушкой",
    Icon: Sparkles,
  },
];

const platformLinks = [
  {
    title: "Помощь рядом",
    href: "/help",
    description: "Поддержка пожилых, волонтёрство, благотворительные фонды",
    Icon: HandHeart,
  },
  {
    title: "Клубы по интересам",
    href: "/clubs",
    description: "Найди единомышленников или создай свой клуб",
    Icon: Users,
  },
  {
    title: "Ярмарка мастеров",
    href: "/fair",
    description: "Товары и услуги местных умельцев",
    Icon: Store,
  },
  {
    title: "Эхо-истории",
    href: "/stories",
    description: "Краеведение, архив, истории жителей",
    Icon: BookOpen,
  },
  {
    title: "Помощь животным",
    href: "/animals",
    description: "Сборы для приютов, найти/отдать животное",
    Icon: PawPrint,
  },
  {
    title: "Голос города",
    href: "/voice",
    description: "Опросы, инициативы, рейтинг доверия",
    Icon: Mic2,
  },
];

const eventCards = [
  { title: "Фестиваль дворов", date: "1 апреля, 17:00", place: "Центральная площадь" },
  { title: "Ярмарка мастеров", date: "3 апреля, 12:00", place: "Городской сквер" },
  { title: "Семейный квест", date: "5 апреля, 11:00", place: "Парк Победы" },
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-emerald-900 py-16 text-white md:py-24">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Эхо Чернушки — голос твоего города
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/90 md:text-xl">
            Платформа, где жители помогают друг другу, делятся талантами, создают сообщества и меняют город к лучшему
          </p>
          <p className="mt-6 max-w-3xl text-white/85">
            Мы верим, что настоящая сила города — в его людях. Здесь вы можете найти единомышленников, получить помощь,
            предложить свою идею или просто узнать, чем живёт Чернушка. Эхо Чернушки — это место, где каждый голос важен.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/help"
              className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-stone-900 shadow-lg transition hover:bg-accent/90"
            >
              Присоединиться
            </Link>
            <a
              href="#about"
              className="rounded-xl border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Узнать больше
            </a>
          </div>
        </div>
      </section>

      <RevealSection id="about">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900">Что такое Эхо Чернушки?</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {missionCards.map(({ title, text, Icon }) => (
              <article key={title} className="rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover">
                <div className="inline-flex rounded-xl bg-primary/10 p-2.5 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">{title}</h3>
                <p className="mt-2 text-sm text-stone-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900">Для каждого — своё Эхо</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platformLinks.map(({ title, href, description, Icon }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-2xl border border-stone-200 bg-stone-50 p-5 transition hover:-translate-y-1 hover:border-primary/30 hover:bg-white hover:shadow-card"
              >
                <div className="inline-flex rounded-xl bg-primary/10 p-2.5 text-primary transition group-hover:bg-primary/15">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">{title}</h3>
                <p className="mt-2 text-sm text-stone-600">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection>
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900">Стань частью Эха</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Выбери раздел",
                text: "Найди то, что тебе интересно",
              },
              {
                step: "2",
                title: "Присоединяйся",
                text: "Стань участником клуба, волонтёром или мастером",
              },
              {
                step: "3",
                title: "Влияй на город",
                text: "Предлагай идеи, участвуй в опросах, меняй Чернушку к лучшему",
              },
            ].map((item) => (
              <article key={item.step} className="rounded-2xl bg-white p-6 shadow-card">
                <p className="text-sm font-semibold text-accent">Шаг {item.step}</p>
                <h3 className="mt-2 text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{item.text}</p>
              </article>
            ))}
          </div>
          <Link
            href="/help"
            className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            Начать
          </Link>
        </div>
      </RevealSection>

      <RevealSection className="bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900">Ближайшие мероприятия</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {eventCards.map((event) => (
              <article key={event.title} className="rounded-2xl border border-stone-200 bg-stone-50 p-5 transition hover:-translate-y-1 hover:bg-white hover:shadow-card">
                <p className="text-sm font-semibold text-accent">{event.date}</p>
                <h3 className="mt-2 text-lg font-semibold text-stone-900">{event.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{event.place}</p>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>
    </main>
  );
}
