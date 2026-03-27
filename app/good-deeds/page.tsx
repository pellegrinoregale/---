export default function GoodDeedsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Лента добрых дел</h1>
      <p className="mt-2 text-stone-600">
        Полная лента историй помощи от волонтёров, фондов и жителей города.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((id) => (
          <article key={id} className="rounded-2xl bg-white p-5 shadow-card">
            <div className="mb-3 h-40 rounded-xl bg-stone-100" />
            <h2 className="text-lg font-semibold">История помощи #{id}</h2>
            <p className="mt-2 text-sm text-stone-600">Короткое описание доброго дела и результат для семьи/приюта.</p>
          </article>
        ))}
      </div>
    </main>
  );
}
