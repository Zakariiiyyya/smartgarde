"use client";
import { useEffect, useState } from "react";
import PlantCard from "@/components/PlantCard";
import PlantForm from "@/components/PlantForm";
import PlantDetail from "@/components/PlantDetail";
import Encyclopedia from "@/components/Encyclopedia";
import Assistant from "@/components/Assistant";
import Diagnosis from "@/components/Diagnosis";
import TabBar, { Tab } from "@/components/TabBar";
import { Plant } from "@/lib/species";
import { cleanPlants, daysLeft, fmt, todayStr } from "@/lib/utils";

const KEY = "plants";

export default function Home() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState<Tab>("today");
  const [openId, setOpenId] = useState<number | null>(null);
  const [form, setForm] = useState<{ editId: number | null } | null>(null);
  const [dark, setDark] = useState(false);

  // localStorage доступен только в браузере, поэтому читаем его после первого рендера
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try { setPlants(cleanPlants(JSON.parse(localStorage.getItem(KEY) ?? "[]"))); } catch {}
    setDark(document.documentElement.dataset.theme === "dark" || matchMedia("(prefers-color-scheme: dark)").matches);
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (loaded) try { localStorage.setItem(KEY, JSON.stringify(plants)); } catch {}
  }, [plants, loaded]);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);

  const water = (id: number) =>
    setPlants((ps) => ps.map((p) => p.id === id
      ? { ...p, last: todayStr(), hist: [todayStr(), ...(p.hist ?? [])].filter((v, i, a) => a.indexOf(v) === i).slice(0, 8) }
      : p));
  const demo = () => {
    const ago = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return fmt(d); };
    setPlants([
      { id: 1, name: "Монстера", species: "monstera", interval: 7, last: ago(9), height: 45 },
      { id: 2, name: "Спатифиллум", species: "spath", interval: 5, last: ago(5), height: 30 },
      { id: 3, name: "Томаты", species: "tomato", interval: 3, last: ago(1), height: 60 },
      { id: 4, name: "Клубника", species: "strawberry", interval: 3, last: ago(3), height: 15 },
      { id: 5, name: "Алоэ вера", species: "aloe", interval: 14, last: ago(4), height: 25 },
    ]);
  };
  const go = (t: Tab) => { setTab(t); setOpenId(null); setForm(null); };

  const editing = form?.editId != null ? plants.find((p) => p.id === form.editId) : undefined;
  const open = plants.find((p) => p.id === openId);
  const sorted = [...plants].sort((a, b) => daysLeft(a) - daysLeft(b));
  const due = sorted.filter((p) => daysLeft(p) <= 0), soon = sorted.filter((p) => daysLeft(p) > 0);

  let view: React.ReactNode;
  if (form) {
    view = <PlantForm plant={editing} onCancel={() => setForm(null)} onSave={(data) => {
      if (editing) setPlants((ps) => ps.map((p) => (p.id === editing.id ? { ...p, ...data } : p)));
      else { setPlants((ps) => [...ps, { id: Date.now(), ...data }]); setTab("plants"); }
      setForm(null);
    }} />;
  } else if (open) {
    view = <PlantDetail plant={open} onBack={() => setOpenId(null)} onWater={water} onEdit={() => setForm({ editId: open.id })}
      onDelete={(id) => { setPlants((ps) => ps.filter((p) => p.id !== id)); setOpenId(null); }} />;
  } else if (tab === "info") view = <Encyclopedia />;
  else if (tab === "scan") view = <Diagnosis />;
  else if (tab === "bot") view = <Assistant plants={plants} />;
  else if (tab === "plants") {
    view = <section><h1 className="mb-3.5 mt-1 text-[22px] font-bold">Мои растения</h1>
      {plants.length ? <div className="md:grid md:grid-cols-2 md:gap-x-2.5">{plants.map((p) => <PlantCard key={p.id} plant={p} onOpen={setOpenId} />)}</div>
        : <p className="py-10 text-center text-mu">Список пуст</p>}</section>;
  } else {
    view = <section><h1 className="mb-3.5 mt-1 text-[22px] font-bold">Сегодня</h1>
      {loaded && !plants.length ? (
        <div className="py-10 text-center text-mu">Пока нет растений.<br />Нажмите «+», чтобы добавить первое 🌱<br /><br />
          <button onClick={demo} className="rounded-xl bg-ac px-3.5 py-2.5 font-semibold text-onac hover:brightness-110">Загрузить примеры</button></div>
      ) : (<>
        {due.length ? <><p className="mb-2 text-sm text-mu">Нужно полить: {due.length}</p>
          {due.map((p) => <PlantCard key={p.id} plant={p} onOpen={setOpenId} onWater={water} />)}</>
          : <p className="mb-2.5 rounded-2xl border border-bd bg-card p-3.5">✅ На сегодня всё полито</p>}
        {soon.length > 0 && <><p className="mb-2 mt-4 text-sm text-mu">Скоро</p>
          {soon.slice(0, 5).map((p) => <PlantCard key={p.id} plant={p} onOpen={setOpenId} />)}</>}
      </>)}</section>;
  }

  return (
    <>
      <header className="fixed right-3 top-[calc(8px+env(safe-area-inset-top))] z-20">
        <button onClick={() => setDark(!dark)} aria-label="Сменить тему"
          className="size-10 rounded-full border border-bd bg-card text-xl hover:brightness-95">{dark ? "☀️" : "🌙"}</button>
      </header>
      <main className="mx-auto max-w-xl px-4 pb-6 pt-4 md:max-w-3xl">{view}</main>
      <footer className="mx-auto max-w-xl px-4 pb-24 text-center text-sm text-mu md:max-w-3xl">
        SmartGarden ·{" "}
        <a href="https://github.com/Zakariiiyyya/smartgarde" target="_blank" rel="noopener noreferrer" className="underline hover:text-ac">
          исходный код на GitHub
        </a>
      </footer>
      {!form && !open && (tab === "today" || tab === "plants") && (
        <button onClick={() => setForm({ editId: null })} aria-label="Добавить растение"
          className="fixed bottom-[calc(76px+env(safe-area-inset-bottom))] right-4 z-10 size-14 rounded-full bg-ac text-3xl text-onac shadow-lg hover:brightness-110">+</button>
      )}
      <TabBar tab={tab} onChange={go} />
    </>
  );
}
