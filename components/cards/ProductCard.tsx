type ProductCardProps = {
  title: string;
  price: string;
  master: string;
  district: string;
};

export default function ProductCard({ title, price, master, district }: ProductCardProps) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover">
      <div className="mb-3 h-36 rounded-xl bg-stone-100" />
      <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
      <p className="mt-1 text-sm font-semibold text-accent">{price}</p>
      <p className="mt-2 text-sm text-stone-600">Мастер: {master}</p>
      <p className="text-sm text-stone-600">Район: {district}</p>
      <button className="mt-4 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white transition hover:bg-primary/90">Связаться</button>
    </article>
  );
}
