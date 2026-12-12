"use client";
import { useRef, useState } from "react";
import { CROP_NAMES, Prediction, translate } from "@/lib/disease";

const LIB = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5";
const MODEL = "onnx-community/mobilenet_v2_1.0_224-plant-disease-identification-ONNX";
type Classifier = (img: string, opts: { top_k: number }) => Promise<Prediction[]>;
type State = { kind: "idle" } | { kind: "busy" } | { kind: "error" } | { kind: "low" } | { kind: "ok"; res: Prediction[] };

export default function Diagnosis() {
  const [img, setImg] = useState<string | null>(null);
  const [state, setState] = useState<State>({ kind: "idle" });
  const clf = useRef<Classifier | null>(null);

  async function diagnose(file?: File) {
    if (!file || state.kind === "busy") return;
    if (img) URL.revokeObjectURL(img);
    const url = URL.createObjectURL(file);
    setImg(url);
    setState({ kind: "busy" });
    try {
      if (!clf.current) {
        const lib = await import(/* webpackIgnore: true */ LIB);
        clf.current = (await lib.pipeline("image-classification", MODEL, { dtype: "fp32" })) as Classifier;
      }
      const res = await clf.current(url, { top_k: 3 });
      setState(res[0].score < 0.5 ? { kind: "low" } : { kind: "ok", res });
    } catch (e) {
      console.error(e);
      setState({ kind: "error" });
    }
  }

  return (
    <section>
      <h1 className="mb-3.5 mt-1 text-[22px] font-bold">Диагностика листа</h1>
      <div className="mb-2.5 rounded-2xl border border-bd bg-card p-3.5">
        <p className="text-sm text-mu">
          Сфотографируйте один лист крупно, на однотонном фоне. Распознаются только: {CROP_NAMES.join(", ")}. Комнатные растения модель не знает.
        </p>
        <label htmlFor="photo" className="mb-1 mt-2.5 block text-sm text-mu">Фото листа</label>
        <input id="photo" type="file" accept="image/*" disabled={state.kind === "busy"} onChange={(e) => diagnose(e.target.files?.[0])}
          className="w-full rounded-[10px] border border-bd bg-bg p-2.5" />
      </div>
      {img && (
        <div className="mb-2.5 rounded-2xl border border-bd bg-card p-3.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="Выбранное фото листа" className="max-h-80 w-full rounded-xl object-contain" />
        </div>
      )}
      <div role="status" className="rounded-2xl border border-bd bg-card p-3.5 empty:hidden">
        {state.kind === "busy" && "Анализирую… Первый раз модель загружается из интернета, подождите."}
        {state.kind === "error" && "Не получилось распознать. Проверьте интернет и выберите фото ещё раз."}
        {state.kind === "low" && "Не уверен в ответе. Попробуйте снять лист ближе, при дневном свете и на однотонном фоне."}
        {state.kind === "ok" && <Result res={state.res} />}
      </div>
    </section>
  );
}

function Result({ res }: { res: Prediction[] }) {
  const best = translate(res[0].label);
  return (
    <>
      <p className="font-semibold">{best.name}</p>
      <p className="text-sm text-mu">Уверенность модели: {Math.round(res[0].score * 100)}%</p>
      <p className="my-2">{best.tip}</p>
      <p className="text-sm text-mu">
        Другие варианты: {res.slice(1).map((x) => `${translate(x.label).name} (${Math.round(x.score * 100)}%)`).join("; ")}
      </p>
      <p className="mt-1 text-sm text-mu">Это подсказка, а не точный диагноз.</p>
    </>
  );
}
