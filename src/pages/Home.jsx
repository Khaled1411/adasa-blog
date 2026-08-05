import { Link } from "react-router-dom";
import { posts, categories, siteInfo } from "../data";
import PostCard from "../components/PostCard";
const stats = [
  {
    value: new Set(posts.map((p) => p.author.name)).size,
    label: "كاتب",
    icon: (
      <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    value: categories.length,
    label: "تصنيفات",
    icon: (
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    ),
  },
  {
    value: "10 آلاف+",
    label: "قارئ",
    icon: (
      <path d="M17 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M15 3.1a4 4 0 0 1 0 7.8M21 20v-1a4 4 0 0 0-3-3.9M11 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    value: posts.length,
    label: "مقالة",
    icon: (
      <path d="M4 19.5V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v14M6 3h11M8 8h7M8 12h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];
export default function Home() {
  const featured = posts.filter((p) => p.featured).slice(0, 3);
  const latest = posts.slice(0, 6);

  return (
    <div>
      <section className="page-backdrop">
        <div className="mx-auto max-w-4xl px-5 pb-20 pt-24 text-center">
          <span className="mx-auto flex w-fit items-center gap-2 rounded-full border border-ember-500/40 bg-ember-500/10 px-4 py-1.5 text-xs font-bold text-ember-400">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            مرحباً بك في {siteInfo.name}
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
          </span>

          <h1 className="mt-6 font-display text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
            اكتشف <span className="text-ember-500">فن</span> التصوير{" "}
            <span className="text-ember-500">الفوتوغرافي</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/blog"
              className="flex items-center gap-2 rounded-full bg-ember-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-ember transition-transform hover:-translate-y-0.5"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M11 6 5 12l6 6M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              استكشف المقالات
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-2 rounded-full border border-ink-border px-6 py-3.5 text-sm font-extrabold text-white transition-colors hover:border-ember-500/50"
            >
              اعرف المزيد
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                <path d="M12 8v5m0 3h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-ink-border bg-ink-surface/60 px-4 py-5 backdrop-blur-sm"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="mx-auto text-ember-500">
                  {s.icon}
                </svg>
                <div className="mt-2 font-display text-xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs text-muted-soft">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold text-ember-500">الأكثر تميزاً</span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                مقالات مختارة بعناية
              </h2>
            </div>
            <Link to="/blog" className="hidden text-sm font-bold text-ember-400 hover:text-ember-300 sm:block">
              كل المقالات ←
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                categoryColor={categories.find((c) => c.name === post.category)?.color}
              />
            ))}
          </div>
        </section>
      )}

      <section className="border-y border-ink-border bg-ink-soft/60">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-center font-display text-2xl font-extrabold text-white sm:text-3xl">
            تصفّح حسب التصنيف
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/blog?category=${encodeURIComponent(cat.name)}`}
                className="group rounded-2xl border border-ink-border bg-ink-surface p-5 text-center transition-colors hover:border-ember-500/40"
              >
                <div className="font-display text-lg font-extrabold text-white group-hover:text-ember-400">
                  {cat.name}
                </div>
                <div className="mt-1 text-xs text-muted-soft">{cat.count} مقالات</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">أحدث المقالات</h2>
          <Link to="/blog" className="text-sm font-bold text-ember-400 hover:text-ember-300">
            كل المقالات ←
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              categoryColor={categories.find((c) => c.name === post.category)?.color}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
