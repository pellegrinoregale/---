import Image from "next/image";

type InfoCardProps = {
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  accent?: string;
};

export default function InfoCard({ title, subtitle, description, image, accent }: InfoCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      {image ? (
        <div className="relative h-40 w-full">
          <Image src={image} alt={title} fill className="object-cover" />
        </div>
      ) : null}
      <div className="p-5">
        {accent ? <p className="text-sm font-semibold text-accent">{accent}</p> : null}
        <h3 className="mt-1 text-lg font-semibold text-stone-900">{title}</h3>
        {subtitle ? <p className="mt-1 text-sm text-primary">{subtitle}</p> : null}
        {description ? <p className="mt-2 text-sm text-stone-600">{description}</p> : null}
      </div>
    </article>
  );
}
