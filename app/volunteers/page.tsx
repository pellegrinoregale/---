export default function VolunteersPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Волонтёры</h1>
      <p className="mt-2 text-stone-600">
        Рейтинг волонтёров, профили и истории выполненных добрых дел.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { name: "Мария Петрова", score: "32 дела", quote: "Сила города — в людях." },
          { name: "Антон Сидоров", score: "25 дел", quote: "Помощь начинается с звонка." },
          { name: "Елена Орлова", score: "20 дел", quote: "Командой можно больше." },
        ].map((vol) => (
          <article key={vol.name} className="rounded-2xl bg-white p-5 shadow-card">
            <div className="h-28 rounded-xl bg-stone-100" />
            <h2 className="mt-3 text-lg font-semibold">{vol.name}</h2>
            <p className="text-sm text-primary">{vol.score}</p>
            <p className="mt-2 text-sm text-stone-600">{vol.quote}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
