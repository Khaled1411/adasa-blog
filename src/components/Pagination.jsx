export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label="الصفحة السابقة"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border text-muted transition-colors hover:border-ember-500/40 hover:text-white disabled:opacity-30 disabled:hover:border-ink-border disabled:hover:text-muted"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
            p === page
              ? "bg-ember-500 text-white shadow-ember"
              : "border border-ink-border text-muted hover:border-ember-500/40 hover:text-white"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="الصفحة التالية"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border text-muted transition-colors hover:border-ember-500/40 hover:text-white disabled:opacity-30 disabled:hover:border-ink-border disabled:hover:text-muted"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
