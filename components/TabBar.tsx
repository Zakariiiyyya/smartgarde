export type Tab = "today" | "plants" | "info" | "scan" | "bot";
const TABS: [Tab, string, string][] = [
  ["today", "💧", "Сегодня"], ["plants", "🪴", "Растения"], ["info", "📖", "Энциклопедия"], ["scan", "📷", "Диагноз"], ["bot", "🤖", "Помощник"],
];

export default function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav aria-label="Основная навигация" className="fixed inset-x-0 bottom-0 z-10 border-t border-bd bg-card pb-[env(safe-area-inset-bottom)]">
      <ul className="mx-auto flex max-w-xl">
        {TABS.map(([k, icon, label]) => (
          <li key={k} className="flex-1">
            <button
              onClick={() => onChange(k)}
              aria-current={tab === k ? "page" : undefined}
              className={`w-full cursor-pointer py-3 text-[13px] hover:text-ac ${tab === k ? "font-bold text-ac" : "text-mu"}`}
            >
              <span aria-hidden className="block text-xl">{icon}</span>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
