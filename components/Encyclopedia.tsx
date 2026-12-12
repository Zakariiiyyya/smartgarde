"use client";
import { useState } from "react";
import { SPECIES } from "@/lib/species";

export default function Encyclopedia() {
  const [q, setQ] = useState("");
  const list = SPECIES.filter((s) => s.n.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <section>
      <h1 className="mb-3.5 mt-1 text-[22px] font-bold">Энциклопедия</h1>
      <label htmlFor="search" className="mb-1 block text-sm text-mu">Поиск растения</label>
      <input
        id="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Например, томаты"
        className="mb-3 w-full rounded-[10px] border border-bd bg-bg p-2.5"
      />
      {list.length === 0 && <p className="py-10 text-center text-mu">Ничего не найдено</p>}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {list.map((s) => (
          <article key={s.k} className="rounded-2xl border border-bd bg-card p-3.5">
            <div className="flex items-center gap-3">
              <span aria-hidden className="grid size-[52px] flex-none place-items-center rounded-[14px] bg-ac2 text-3xl">{s.e}</span>
              <div>
                <h2 className="font-semibold">{s.n}</h2>
                <p className="text-sm text-mu">Полив: раз в {s.w} дн. · Свет: {s.light}</p>
              </div>
            </div>
            <p className="mt-2.5">{s.tip}</p>
            <p className="mt-1.5 text-sm text-mu">Рост ≈ {s.g} см {s.ann ? "за сезон" : "в год"}, до {s.max} см</p>
          </article>
        ))}
      </div>
    </section>
  );
}
