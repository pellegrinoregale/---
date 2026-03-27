import Link from "next/link";

const links = [
  { href: "/afisha", label: "Афиша" },
  { href: "/events", label: "События" },
  { href: "/clubs", label: "Клубы" },
  { href: "/fair", label: "Ярмарка" },
  { href: "/help", label: "Помощь" },
  { href: "/appeals", label: "Обращения" },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <p className="text-lg font-semibold text-primary">Эхо Чернушки</p>
          <p className="mt-2 text-sm text-stone-600">
            Городская платформа: события, клубы, ярмарка, помощь и обращения.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase text-stone-500">Контакты</p>
          <p className="mt-2 text-sm text-stone-700">hello@echo-chernushki.local</p>
          <p className="text-sm text-stone-700">+7 (900) 000-00-00</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase text-stone-500">Разделы</p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="text-stone-700 hover:text-primary">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
