"use client";
import { useState } from "react";
import { Plant, speciesOf } from "@/lib/species";
import { effInterval, forecast } from "@/lib/utils";
import { StatusPill } from "./PlantCard";

type Props = { plant: Plant; onBack: () => void; onWater: (id: number) => void; onEdit: () => void; onDelete: (id: number) => void };
const card = "mb-2.5 rounded-2xl border border-bd bg-card p-3.5";
const ghost = "rounded-xl border border-bd px-3.5 py-2.5 text-mu hover:text-tx";

export default function PlantDetail({ plant: p, onBack, onWater, onEdit, onDelete }: Props) {
  const [confirm, setConfirm] = useState(false);
  const s = speciesOf(p.species), f = forecast(p), eff = effInterval(p);
  const mx = Math.max(...f.map((x) => x[1]), p.height);
  return (
    <section>
      <button onClick={onBack} className={`${ghost} px-3 py-1.5 text-sm`}>← Назад</button>
      <div className="my-3.5 flex items-center gap-3">
        <span aria-hidden className="grid size-[52px] place-items-center rounded-[14px] bg-ac2 text-3xl">{s.e}</span>
        <div><h1 className="text-[22px] font-bold">{p.name}</h1><p className="text-sm text-mu">{s.n}</p></div>
      </div>
      <div className={card}>
        <StatusPill plant={p} />
        <p className="my-2 text-sm text-mu">Последний полив: {p.last}. Интервал: {eff} дн.{eff !== p.interval && ` (зимой реже, базово ${p.interval})`}</p>
        {p.hist && p.hist.length > 1 && <p className="mb-2 text-sm text-mu">История: {p.hist.slice(0, 5).join(", ")}</p>}
        <div className="flex gap-3">
          <button onClick={() => onWater(p.id)} className="rounded-xl bg-ac px-3.5 py-2.5 font-semibold text-white hover:brightness-110">💧 Полил сегодня</button>
          <button onClick={onEdit} className={ghost}>✏️ Изменить</button>
        </div>
      </div>
      <div className={card}>
        <h2 className="font-semibold">Прогноз роста{s.ann && " (за сезон)"}</h2>
        <p className="mb-2 text-sm text-mu">Сейчас: {p.height} см</p>
        {f.map(([m, h]) => (
          <div key={m}>
            <p className="text-sm text-mu">Через {m} мес.: ~{h} см</p>
            <div className="my-1 mb-2.5 h-2.5 overflow-hidden rounded-md bg-ac2"><div className="h-full bg-ac" style={{ width: `${(h / mx) * 100}%` }} /></div>
          </div>
        ))}
      </div>
      <div className={card}>
        <h2 className="font-semibold">Уход</h2>
        <p className="mt-1.5">{s.tip}</p>
        <p className="mt-1.5 text-sm text-mu">Свет: {s.light}</p>
      </div>
      <button onClick={() => (confirm ? onDelete(p.id) : setConfirm(true))} className={`${ghost} text-bad`}>
        {confirm ? "Нажмите ещё раз, чтобы удалить" : "Удалить растение"}
      </button>
    </section>
  );
}
