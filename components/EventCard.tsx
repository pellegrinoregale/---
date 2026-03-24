import Image from "next/image";

export type EventCardProps = {
  title: string;
  date: string;
  location: string;
  image: string;
};

export default function EventCard({
  title,
  date,
  location,
  image,
}: EventCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="space-y-2 p-5">
        <h3 className="text-lg font-semibold text-stone-900 transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="text-sm text-accent font-medium">{date}</p>
        <p className="text-sm text-stone-600">{location}</p>
      </div>
    </article>
  );
}
