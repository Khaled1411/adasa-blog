import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-backdrop flex min-h-[80vh] items-center justify-center px-5 text-center">
      <div>
        <span className="font-display text-8xl font-black text-ember-500/90">404</span>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
          الصفحة اللي بتدور عليها مش موجودة
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
          يمكن الرابط اتغيّر أو الصفحة اتشالت. ارجع للرئيسية أو استكشف المقالات بدل ما تفضل هنا لوحدك.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="rounded-full bg-ember-500 px-6 py-3 text-sm font-extrabold text-white shadow-ember transition-transform hover:-translate-y-0.5"
          >
            الرجوع للرئيسية
          </Link>
          <Link
            to="/blog"
            className="rounded-full border border-ink-border px-6 py-3 text-sm font-extrabold text-white transition-colors hover:border-ember-500/50"
          >
            استكشف المدونة
          </Link>
        </div>
      </div>
    </div>
  );
}
