import { Link } from "react-router-dom";
import { siteInfo } from "../data";

const socialIcons = {
  twitter: (
    <path d="M22 5.9c-.7.3-1.5.5-2.3.6a4 4 0 0 0 1.7-2.2 7.9 7.9 0 0 1-2.5 1 4 4 0 0 0-6.8 3.6A11.3 11.3 0 0 1 3.9 4.6a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.7-.5v.1a4 4 0 0 0 3.2 3.9c-.6.1-1.2.2-1.8.1a4 4 0 0 0 3.7 2.7A8 8 0 0 1 2 17.9a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.3-6 11.3-11.3v-.5A8 8 0 0 0 22 5.9Z" />
  ),
  github: (
    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1-1.5-1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.8 9.8 0 0 1 5.2 0c2-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
  ),
  linkedin: (
    <path d="M6.9 8.4H3.4V20h3.5V8.4ZM5.2 3.3a2 2 0 1 0 0 4.1 2 2 0 0 0 0-4.1ZM20.6 20h-3.5v-6.1c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V20H9.3V8.4h3.4v1.6h.1a3.7 3.7 0 0 1 3.3-1.8c3.6 0 4.3 2.4 4.3 5.4V20Z" />
  ),
  youtube: (
    <path d="M22 12s0-3-.4-4.4a2.9 2.9 0 0 0-2-2C17.9 5.2 12 5.2 12 5.2s-5.9 0-7.6.4a2.9 2.9 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.4a2.9 2.9 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.9 2.9 0 0 0 2-2C22 15 22 12 22 12ZM10 15.4V8.6l6 3.4-6 3.4Z" />
  ),
};

export default function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink-soft">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ember-500/60 text-ember-500">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                {siteInfo.name}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
              {siteInfo.description}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-extrabold text-white">روابط</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><Link to="/" className="hover:text-ember-400">الرئيسية</Link></li>
              <li><Link to="/blog" className="hover:text-ember-400">المدونة</Link></li>
              <li><Link to="/about" className="hover:text-ember-400">من نحن</Link></li>
              <li><Link to="/privacy" className="hover:text-ember-400">سياسة الخصوصية</Link></li>
              <li><Link to="/terms" className="hover:text-ember-400">شروط الاستخدام</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-extrabold text-white">تواصل معنا</h3>
            <a
              href={`mailto:${siteInfo.email}`}
              className="mt-3 block text-sm text-muted hover:text-ember-400"
              dir="ltr"
            >
              {siteInfo.email}
            </a>
            <div className="mt-4 flex gap-2">
              {Object.entries(siteInfo.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={key}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-border text-muted transition-colors hover:border-ember-500/50 hover:text-ember-400"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    {socialIcons[key]}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-ink-border pt-6 text-center text-xs text-muted-soft">
          © {new Date().getFullYear()} {siteInfo.name} — جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
