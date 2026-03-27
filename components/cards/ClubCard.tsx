type ClubCardProps = {
  title: string;
  category: string;
  members: string;
  description: string;
};

export default function ClubCard({ title, category, members, description }: ClubCardProps) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover">
      <p className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{category}</p>
      <h3 className="mt-3 text-lg font-semibold text-stone-900">{title}</h3>
      <p className="text-sm text-stone-500">Участников: {members}</p>
      <p className="mt-2 text-sm text-stone-600">{description}</p>
    </article>
  );
}
