"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Tabs from "@/components/ui/Tabs";

type ThanksReview = {
  volunteer: string;
  text: string;
  rating: number;
  createdAt: string;
};

type Story = {
  id: string;
  title: string;
  author: string;
  date: string;
  text: string;
  image: string;
};

const defaultStories: Story[] = [
  {
    id: "s1",
    title: "Помощь продуктами пожилой семье",
    author: "Волонтёр Мария П.",
    date: "26.03.2026",
    text: "Собрали и доставили продукты на неделю, подключили соседей к постоянной поддержке.",
    image: "Фото",
  },
  {
    id: "s2",
    title: "Сопровождение в поликлинику",
    author: "Фонд «Тепло рядом»",
    date: "25.03.2026",
    text: "Организовали сопровождение и запись к врачу для маломобильного жителя.",
    image: "Фото",
  },
  {
    id: "s3",
    title: "Сбор школьных наборов",
    author: "Волонтёрский штаб",
    date: "23.03.2026",
    text: "Закрыли сбор рюкзаков и канцелярии для детей из нуждающихся семей.",
    image: "Фото",
  },
];

const helpMarks = [
  { place: "ул. Ленина", type: "Продукты", note: "помощь продуктами" },
  { place: "ул. Мира", type: "Сопровождение", note: "сопровождение в медучреждение" },
  { place: "ул. Парковая", type: "Лекарства", note: "доставка лекарств" },
];

export default function HelpPage() {
  const [stories, setStories] = useState<Story[]>(defaultStories);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [thanksModalOpen, setThanksModalOpen] = useState(false);
  const [selectedHelpType, setSelectedHelpType] = useState("Все");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState<ThanksReview[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("echo-help-reviews");
    if (raw) {
      try {
        setReviews(JSON.parse(raw) as ThanksReview[]);
      } catch {
        setReviews([]);
      }
    }
  }, []);

  function submitStory(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const text = String(form.get("text") ?? "").trim();
    const photo = String(form.get("photo") ?? "").trim();
    if (!title || !text) return;

    setStories((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        author: "Житель города",
        date: new Date().toLocaleDateString("ru-RU"),
        text,
        image: photo || "Фото",
      },
      ...prev,
    ]);
    e.currentTarget.reset();
    setStoryModalOpen(false);
  }

  function submitThanks(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!reviewText.trim()) return;
    const next: ThanksReview[] = [
      {
        volunteer: "Мария Петрова",
        text: reviewText.trim(),
        rating: reviewRating,
        createdAt: new Date().toLocaleDateString("ru-RU"),
      },
      ...reviews,
    ];
    setReviews(next);
    localStorage.setItem("echo-help-reviews", JSON.stringify(next));
    setReviewText("");
    setReviewRating(5);
    setThanksModalOpen(false);
  }

  const filteredMarks = useMemo(
    () => helpMarks.filter((m) => selectedHelpType === "Все" || m.type === selectedHelpType),
    [selectedHelpType],
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Помощь рядом</h1>
      <p className="mt-2 text-stone-600">Заявки, волонтёры, фонды и добрые истории города.</p>

      <div className="mt-8">
        <Tabs
          tabs={[
            { id: "need", label: "Нужна помощь" },
            { id: "volunteer", label: "Хочу помочь" },
            { id: "funds", label: "Фонды" },
            { id: "feed", label: "Лента добрых дел" },
            { id: "map", label: "Карта помощи" },
          ]}
          defaultTab="feed"
          childrenById={{
            need: (
              <form className="grid gap-4 rounded-2xl bg-white p-6 shadow-card md:grid-cols-2">
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="ФИО" />
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Телефон" />
                <input className="rounded-lg border border-stone-200 px-3 py-2 md:col-span-2" placeholder="Что нужно" />
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Адрес" />
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Когда нужна помощь" />
                <button type="button" className="rounded-lg bg-primary px-4 py-2 text-white md:col-span-2">Отправить заявку</button>
              </form>
            ),
            volunteer: (
              <form className="grid gap-4 rounded-2xl bg-white p-6 shadow-card md:grid-cols-2">
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Имя" />
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Телефон" />
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Навыки" />
                <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Район" />
                <button type="button" className="rounded-lg bg-primary px-4 py-2 text-white md:col-span-2">Зарегистрироваться</button>
              </form>
            ),
            funds: (
              <div className="grid gap-4 md:grid-cols-3">
                {["Тепло рядом", "Добрый город", "Помощь вместе"].map((name) => (
                  <article key={name} className="rounded-2xl bg-white p-5 shadow-card">
                    <p className="text-xl">🤝</p>
                    <h3 className="mt-2 text-lg font-semibold">{name}</h3>
                    <p className="mt-2 text-sm text-stone-600">Адресная помощь семьям, пожилым и людям с ОВЗ.</p>
                    <a href="#" className="mt-3 inline-block text-sm font-semibold text-primary">Подробнее</a>
                  </article>
                ))}
              </div>
            ),
            feed: (
              <div>
                <div className="mb-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStoryModalOpen(true)}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
                  >
                    Поделиться своей историей
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {stories.map((story) => (
                    <article key={story.id} className="rounded-2xl bg-white p-5 shadow-card">
                      <div className="mb-3 flex h-36 items-center justify-center rounded-xl bg-stone-100 text-stone-500">
                        {story.image}
                      </div>
                      <h3 className="text-lg font-semibold">{story.title}</h3>
                      <p className="mt-1 text-xs text-stone-500">
                        {story.author} · {story.date}
                      </p>
                      <p className="mt-3 text-sm text-stone-700">{story.text}</p>
                      <button
                        type="button"
                        onClick={() => setThanksModalOpen(true)}
                        className="mt-4 rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary"
                      >
                        Поблагодарить
                      </button>
                    </article>
                  ))}
                </div>
                <article className="mt-8 rounded-2xl bg-white p-5 shadow-card">
                  <h3 className="text-lg font-semibold">Профиль волонтёра: Мария Петрова</h3>
                  <p className="mt-1 text-sm text-stone-600">Отзывы хранятся в localStorage и видны здесь.</p>
                  <ul className="mt-4 space-y-2">
                    {reviews.length === 0 ? (
                      <li className="text-sm text-stone-500">Пока нет отзывов.</li>
                    ) : (
                      reviews.map((review, index) => (
                        <li key={`${review.createdAt}-${index}`} className="rounded-lg bg-stone-50 p-3 text-sm">
                          <p>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
                          <p className="mt-1 text-stone-700">{review.text}</p>
                          <p className="mt-1 text-xs text-stone-500">{review.createdAt}</p>
                        </li>
                      ))
                    )}
                  </ul>
                </article>
              </div>
            ),
            map: (
              <div className="rounded-2xl bg-white p-5 shadow-card">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium">Тип помощи:</span>
                  {["Все", "Продукты", "Сопровождение", "Лекарства"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedHelpType(type)}
                      className={`rounded-full px-3 py-1 text-sm ${
                        selectedHelpType === type ? "bg-primary text-white" : "bg-stone-100 text-stone-700"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <div className="flex h-64 items-center justify-center rounded-xl bg-stone-100 text-stone-600">
                  Заглушка интерактивной карты (Яндекс.Карты)
                </div>
                <ul className="mt-4 grid gap-2">
                  {filteredMarks.map((mark) => (
                    <li key={`${mark.place}-${mark.type}`} className="rounded-lg bg-stone-50 p-3 text-sm">
                      <span className="font-semibold">{mark.place}</span> — {mark.note}
                    </li>
                  ))}
                </ul>
              </div>
            ),
          }}
        />
      </div>

      {storyModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={submitStory} className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold">Новая история помощи</h2>
            <div className="mt-4 space-y-3">
              <input name="title" className="w-full rounded-lg border border-stone-200 px-3 py-2" placeholder="Заголовок" />
              <textarea name="text" rows={4} className="w-full rounded-lg border border-stone-200 px-3 py-2" placeholder="Текст истории" />
              <input name="photo" className="w-full rounded-lg border border-stone-200 px-3 py-2" placeholder="Ссылка на фото (опционально)" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setStoryModalOpen(false)} className="rounded-lg px-3 py-2 text-sm">Отмена</button>
              <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">Опубликовать</button>
            </div>
          </form>
        </div>
      ) : null}

      {thanksModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={submitThanks} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold">Поблагодарить волонтёра</h2>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows={4}
              className="mt-4 w-full rounded-lg border border-stone-200 px-3 py-2"
              placeholder="Текст отзыва"
            />
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium">Оценка</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className={`text-2xl ${reviewRating >= star ? "text-amber-500" : "text-stone-300"}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setThanksModalOpen(false)} className="rounded-lg px-3 py-2 text-sm">Отмена</button>
              <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">Сохранить отзыв</button>
            </div>
          </form>
        </div>
      ) : null}
    </main>
  );
}
