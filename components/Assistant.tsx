"use client";
import { useState } from "react";
import { Plant } from "@/lib/species";
import { answer } from "@/lib/assistant";

type Msg = { r: "u" | "b"; t: string };
const HINTS = ["Что полить сегодня?", "Расскажи про монстеру", "Чем подкормить томаты?", "Почему желтеют листья алоэ?"];
const HELLO: Msg = {
  r: "b",
  t: "Привет! Я помощник Aigard. Назовите растение — расскажу всё: полив, свет, температуру, грунт, подкормку и проблемы. Или спросите: «Чем подкормить томаты?», «Почему желтеют листья монстеры?», «Что полить сегодня?»",
};

export default function Assistant({ plants }: { plants: Plant[] }) {
  const [chat, setChat] = useState<Msg[]>([HELLO]);
  const [q, setQ] = useState("");

  function ask(text: string) {
    const t = text.trim();
    if (!t) return;
    setChat((c) => [...c, { r: "u", t }, { r: "b", t: answer(t, plants) }]);
    setQ("");
  }

  return (
    <section>
      <h1 className="mb-3.5 mt-1 text-[22px] font-bold">Помощник</h1>
      <div aria-live="polite">
        {chat.map((m, i) => (
          <div key={i} className={`my-2 flex ${m.r === "u" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] whitespace-pre-line rounded-2xl border p-3.5 ${m.r === "u" ? "border-0 bg-ac text-white" : "border-bd bg-card"}`}>{m.t}</p>
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="mt-2.5 flex gap-3">
        <label htmlFor="q" className="sr-only">Ваш вопрос</label>
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Задайте вопрос…" className="w-full rounded-[10px] border border-bd bg-bg p-2.5" />
        <button type="submit" aria-label="Отправить" className="rounded-xl bg-ac px-3.5 py-2.5 font-semibold text-white hover:brightness-110">→</button>
      </form>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {HINTS.map((h) => (
          <button key={h} onClick={() => ask(h)} className="rounded-xl border border-bd px-2.5 py-1.5 text-sm text-mu hover:text-tx">{h}</button>
        ))}
      </div>
    </section>
  );
}
