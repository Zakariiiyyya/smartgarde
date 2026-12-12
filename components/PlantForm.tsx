"use client";
import { useState } from "react";
import { Plant, SPECIES, speciesOf } from "@/lib/species";
import { todayStr } from "@/lib/utils";

type Props = { plant?: Plant; onSave: (p: Omit<Plant, "id">) => void; onCancel: () => void };
const field = "w-full rounded-[10px] border border-bd bg-bg p-2.5";
const lbl = "mb-1 mt-2.5 block text-sm text-mu";

export default function PlantForm({ plant, onSave, onCancel }: Props) {
  const [name, setName] = useState(plant?.name ?? "");
  const [sp, setSp] = useState(plant?.species ?? SPECIES[0].k);
  const [iv, setIv] = useState(String(plant?.interval ?? SPECIES[0].w));
  const [h, setH] = useState(String(plant?.height ?? 20));
  const [last, setLast] = useState(plant?.last ?? todayStr());
  const [err, setErr] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const interval = parseInt(iv), height = parseFloat(h);
    if (!(interval >= 1 && interval <= 365)) return setErr("Интервал полива: от 1 до 365 дней");
    if (!(height >= 1 && height <= 1000)) return setErr("Высота: от 1 до 1000 см");
    if (!last || last > todayStr()) return setErr("Дата последнего полива не может быть в будущем");
    onSave({ name: name.trim() || speciesOf(sp).n, species: sp, interval, height, last, hist: plant?.hist });
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="mb-3.5 mt-1 text-[22px] font-bold">{plant ? "Изменить растение" : "Новое растение"}</h1>
      <div className="rounded-2xl border border-bd bg-card p-3.5">
        <label htmlFor="f-name" className={lbl}>Название (необязательно)</label>
        <input id="f-name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Например, Монстера из гостиной" />
        <label htmlFor="f-sp" className={lbl}>Вид</label>
        <select id="f-sp" className={field} value={sp} onChange={(e) => { setSp(e.target.value); setIv(String(speciesOf(e.target.value).w)); }}>
          {SPECIES.map((s) => <option key={s.k} value={s.k}>{s.e} {s.n}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="f-iv" className={lbl}>Полив раз в (дн.)</label>
            <input id="f-iv" type="number" className={field} value={iv} onChange={(e) => setIv(e.target.value)} />
          </div>
          <div>
            <label htmlFor="f-h" className={lbl}>Высота (см)</label>
            <input id="f-h" type="number" className={field} value={h} onChange={(e) => setH(e.target.value)} />
          </div>
        </div>
        <label htmlFor="f-last" className={lbl}>Последний полив</label>
        <input id="f-last" type="date" max={todayStr()} className={field} value={last} onChange={(e) => setLast(e.target.value)} />
        {err && <p role="alert" className="mt-3 text-sm font-semibold text-bad">{err}</p>}
        <div className="mt-4 flex gap-3">
          <button type="submit" className="flex-1 rounded-xl bg-ac px-3.5 py-2.5 font-semibold text-white hover:brightness-110">Сохранить</button>
          <button type="button" onClick={onCancel} className="rounded-xl border border-bd px-3.5 py-2.5 text-mu hover:text-tx">Отмена</button>
        </div>
      </div>
    </form>
  );
}
