import { getCategoryStyle } from "../utils/categoryColors";
export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange("الكل")}
        className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
          active === "الكل"
            ? "border-ember-500 bg-ember-500 text-white"
            : "border-ink-border text-muted hover:border-ember-500/40 hover:text-white"
        }`}
      >
        الكل
      </button>
      {categories.map((cat) => {
        const style = getCategoryStyle(cat.color);
        const isActive = active === cat.name;
        return (
          <button
            key={cat.name}
            type="button"
            onClick={() => onChange(cat.name)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
              isActive
                ? "border-ember-500 bg-ember-500 text-white"
                : "border-ink-border text-muted hover:border-ember-500/40 hover:text-white"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-white" : style.dot}`} />
            {cat.name}
            <span className={isActive ? "text-white/70" : "text-muted-soft"}>{cat.count}</span>
          </button>
        );
      })}
    </div>
  );
}
