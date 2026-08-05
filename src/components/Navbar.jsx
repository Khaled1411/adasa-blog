import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { siteInfo } from "../data";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-border/80 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ember-500/60 text-ember-500">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="1.4" fill="currentColor" />
            </svg>
          </span>
          <span className="leading-tight text-right">
            <span className="block font-display text-lg font-extrabold text-white">
              {siteInfo.name}
            </span>
            <span className="block text-[11px] text-muted">{siteInfo.tagline}</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-ink-border bg-ink-surface/80 p-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? "bg-ember-500 text-white shadow-ember"
                    : "text-muted hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/blog"
            aria-label="ابحث في المدونة"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border text-muted transition-colors hover:border-ember-500/50 hover:text-ember-400"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </Link>
          <Link
            to="/blog"
            className="rounded-full bg-ember-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-ember transition-transform hover:-translate-y-0.5"
          >
            ابدأ القراءة
          </Link>
        </div>
        <button
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-ink-border text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="فتح القائمة"
          aria-expanded={open}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-1 border-t border-ink-border bg-ink-soft px-5 py-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-bold ${
                  isActive ? "bg-ember-500 text-white" : "text-muted"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
