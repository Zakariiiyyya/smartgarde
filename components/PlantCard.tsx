import { Plant, speciesOf } from "@/lib/species";
import { daysLeft, effInterval } from "@/lib/utils";

export function StatusPill({ plant }: { plant: Plant }) {
  const d = daysLeft(plant);
  const [cls, text] =
    d < 0 ? ["bg-bad2 text-bad", `Просрочено на ${-d} дн.`]
    : d === 0 ? ["bg-wa2 text-wa", "Полить сегодня"]
    : ["bg-ac2 text-ac", `Через ${d} дн.`];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-sm ${cls}`}>{text}</span>;
}

type Props = { plant: Plant; onOpen: (id: number) => void; onWater?: (id: number) => void };

export default function PlantCard({ plant, onOpen, onWater }: Props) {
  const s = speciesOf(plant.species);
  const eff = effInterval(plant);
  return (
    <article className="mb-2.5 flex items-center gap-3 rounded-2xl border border-bd bg-card p-3.5">
      <button
        onClick={() => onOpen(plant.id)}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-left hover:opacity-90 focus-visible:outline-2"
      >
        <span aria-hidden className="grid size-[52px] flex-none place-items-center rounded-[14px] bg-ac2 text-3xl">{s.e}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{plant.name}</span>
          <span className="block text-sm text-mu">{s.n} · каждые {eff} дн.{eff !== plant.interval && " ❄️"}</span>
          <StatusPill plant={plant} />
        </span>
      </button>
      {onWater && (
        <button
          onClick={() => onWater(plant.id)}
          className="rounded-xl bg-ac px-3 py-2 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline-2"
        >
          💧 Полил
        </button>
      )}
    </article>
  );
}
