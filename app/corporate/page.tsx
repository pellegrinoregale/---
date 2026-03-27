export default function CorporatePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Корпоративное волонтёрство</h1>
      <p className="mt-2 max-w-3xl text-stone-600">
        Раздел для компаний: участие в городских инициативах, командные выезды
        и совместные проекты помощи.
      </p>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          "Повышение вовлечённости команды",
          "Социальная репутация бренда",
          "Понятная система отчётности и рейтинга",
        ].map((benefit) => (
          <article key={benefit} className="rounded-2xl bg-white p-5 shadow-card">
            <h2 className="text-lg font-semibold">{benefit}</h2>
            <p className="mt-2 text-sm text-stone-600">
              Готовые сценарии участия в проектах и поддержка координатора.
            </p>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-2xl bg-white p-6 shadow-card">
        <h2 className="text-2xl font-bold">Заявка от компании</h2>
        <form className="mt-4 grid gap-4 md:grid-cols-2">
          <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Название компании" />
          <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Контактное лицо" />
          <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Телефон / email" />
          <input className="rounded-lg border border-stone-200 px-3 py-2" placeholder="Количество сотрудников" />
          <button
            type="button"
            className="rounded-lg bg-primary px-4 py-2 font-semibold text-white md:col-span-2"
          >
            Отправить заявку
          </button>
        </form>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Компании-участники</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {["ООО Север", "ТехПром", "Забота Банк"].map((company) => (
            <article key={company} className="rounded-2xl bg-white p-5 shadow-card">
              <h3 className="text-lg font-semibold">{company}</h3>
              <p className="mt-2 text-sm text-stone-600">
                Участвует в городских акциях помощи и экологических выездах.
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
