"use client";

import { useState } from "react";

type Tab = { id: string; label: string };

export default function Tabs({ tabs, childrenById, defaultTab }: { tabs: Tab[]; childrenById: Record<string, React.ReactNode>; defaultTab?: string }) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${active === tab.id ? "bg-primary text-white" : "bg-white text-stone-700 hover:bg-stone-100"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{childrenById[active] ?? null}</div>
    </div>
  );
}
