export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative flex-1">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-soft"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
        <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="ابحث عن مقالة، كاتب، أو موضوع..."
        aria-label="بحث في المدونة"
        className="w-full rounded-full border border-ink-border bg-ink-surface py-3 pl-4 pr-12 text-sm text-white placeholder:text-muted-soft outline-none transition-colors focus:border-ember-500/60"
      />
    </div>
  );
}
