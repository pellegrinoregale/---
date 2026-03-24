import EventCard from "@/components/EventCard";
import FeedbackForm from "@/components/FeedbackForm";
import Navbar from "@/components/Navbar";

const events = [
  {
    title: "Зимний фестиваль на площади",
    date: "15 марта, 18:00",
    location: "Центральная площадь",
    image:
      "https://images.unsplash.com/photo-1540039155733-5bb30b53aa88?w=800&q=80",
  },
  {
    title: "Выставка местных художников",
    date: "22 марта — 5 апреля",
    location: "ДК «Родина»",
    image:
      "https://images.unsplash.com/photo-1531243269054-5eab89f3413d?w=800&q=80",
  },
  {
    title: "Субботник «Чистый город»",
    date: "29 марта, 10:00",
    location: "Сбор у парка",
    image:
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&q=80",
  },
];

const communities = [
  {
    title: "Театральная студия",
    desc: "Постановки, импровизация и сцена для начинающих.",
    tag: "Творчество",
  },
  {
    title: "Спортивный клуб «Старт»",
    desc: "Лёгкая атлетика и командные игры по выходным.",
    tag: "Спорт",
  },
  {
    title: "Клуб настольных игр",
    desc: "Встречи по вечерам: стратегии, ролевки, турниры.",
    tag: "Досуг",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <header
        className="border-b border-stone-200/70 bg-gradient-to-r from-white to-stone-50/90 px-4 py-5 md:px-6"
        aria-label="Эхо-Чернушки"
      >
        <div className="mx-auto max-w-6xl md:flex md:items-center md:justify-between md:gap-4">
          <p className="text-xl font-bold tracking-tight text-primary md:text-2xl">
            Эхо-Чернушки
          </p>
          <p className="mt-1 text-sm text-stone-600 md:mt-0 md:text-right">
            Городская платформа для жителей
          </p>
        </div>
      </header>

      <section
        className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-emerald-900 px-4 py-20 text-white md:py-28"
        aria-labelledby="hero-title"
      >
        <div
          className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-white/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl md:px-6">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-white/70">
            Городская платформа
          </p>
          <h1
            id="hero-title"
            className="max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
          >
            Голос твоего города
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">
            Афиша событий, активные сообщества и прямой канал обратной связи —
            всё для жителей Чернушек в одном месте.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#afisha"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-stone-900 shadow-lg transition-all hover:bg-accent/90 hover:shadow-xl"
            >
              Смотреть афишу
            </a>
            <a
              href="#feedback"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Написать обращение
            </a>
          </div>
        </div>
      </section>

      <main>
        <section
          id="afisha"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:px-6 md:py-20"
          aria-labelledby="afisha-title"
        >
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                id="afisha-title"
                className="text-3xl font-bold tracking-tight text-stone-900 md:text-4xl"
              >
                Афиша
              </h2>
              <p className="mt-2 max-w-xl text-stone-600">
                Ближайшие мероприятия — заглушки для демонстрации раздела.
              </p>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((ev) => (
              <EventCard key={ev.title} {...ev} />
            ))}
          </div>
        </section>

        <section
          id="communities"
          className="border-y border-stone-200/80 bg-white py-16 md:py-20"
          aria-labelledby="communities-title"
        >
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2
              id="communities-title"
              className="text-3xl font-bold tracking-tight text-stone-900 md:text-4xl"
            >
              Сообщества
            </h2>
            <p className="mt-2 max-w-xl text-stone-600">
              Кружки и секции — присоединяйтесь к городским инициативам.
            </p>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {communities.map((c) => (
                <li key={c.title}>
                  <article className="group h-full rounded-2xl border border-stone-100 bg-stone-50/80 p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:bg-white hover:shadow-card-hover">
                    <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                      {c.tag}
                    </span>
                    <h3 className="mt-4 text-xl font-semibold text-stone-900 transition-colors group-hover:text-primary">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {c.desc}
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="business"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:px-6 md:py-20"
          aria-labelledby="business-title"
        >
          <div className="rounded-2xl bg-gradient-to-r from-stone-900 to-primary p-8 text-white shadow-card md:p-12">
            <h2 id="business-title" className="text-2xl font-bold md:text-3xl">
              Бизнесу
            </h2>
            <p className="mt-3 max-w-2xl text-white/85">
              Разместите мероприятие, партнёрскую акцию или вакансию на
              платформе. Здесь будет форма заявки — пока блок-заглушка с
              контактами в подвале.
            </p>
            <a
              href="#feedback"
              className="mt-6 inline-flex rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-stone-900 transition hover:bg-accent/90"
            >
              Связаться с редакцией
            </a>
          </div>
        </section>

        <section
          id="feedback"
          className="scroll-mt-24 bg-stone-100/80 px-4 py-16 md:px-6 md:py-20"
          aria-labelledby="feedback-title"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="feedback-title"
              className="text-center text-3xl font-bold tracking-tight text-stone-900 md:text-4xl"
            >
              Обращение
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-stone-600">
              Задайте вопрос или оставьте предложение — мы передадим его
              ответственным службам.
            </p>
            <div className="mt-10">
              <FeedbackForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-14">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="text-lg font-semibold text-primary">Эхо-Чернушки</p>
              <p className="mt-2 text-sm text-stone-600">
                Независимая городская платформа для жителей и гостей города.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                Контакты
              </p>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                <li>
                  <a
                    href="mailto:hello@echo-chernushki.local"
                    className="transition hover:text-primary"
                  >
                    hello@echo-chernushki.local
                  </a>
                </li>
                <li>
                  <a href="tel:+79000000000" className="transition hover:text-primary">
                    +7 (900) 000-00-00
                  </a>
                </li>
                <li className="text-stone-600">Чернушки, ул. Примерная, 1</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                Разделы
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-sm">
                <li>
                  <a href="#afisha" className="text-stone-700 hover:text-primary">
                    Афиша
                  </a>
                </li>
                <li>
                  <a
                    href="#communities"
                    className="text-stone-700 hover:text-primary"
                  >
                    Сообщества
                  </a>
                </li>
                <li>
                  <a href="#business" className="text-stone-700 hover:text-primary">
                    Бизнесу
                  </a>
                </li>
                <li>
                  <a href="#feedback" className="text-stone-700 hover:text-primary">
                    Обращение
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-10 border-t border-stone-100 pt-8 text-center text-xs text-stone-500">
            © {new Date().getFullYear()} Эхо-Чернушки. Все права защищены.
          </p>
        </div>
      </footer>
    </>
  );
}
