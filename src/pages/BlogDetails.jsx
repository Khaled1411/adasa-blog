import { Link, useParams, Navigate } from "react-router-dom";
import { posts, categories } from "../data";
import PostCard from "../components/PostCard";
import { getCategoryStyle } from "../utils/categoryColors";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogDetails() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/404" replace />;

  const style = getCategoryStyle(categories.find((c) => c.name === post.category)?.color);
  const related = posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3);
  const paragraphs = post.content.split("\n\n");

  return (
    <div className="page-backdrop">
      <article className="mx-auto max-w-3xl px-5 py-14">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-muted hover:text-ember-400">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M11 6 5 12l6 6M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          الرجوع للمدونة
        </Link>

        <span className={`mt-6 inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold ring-1 ${style.text} ${style.bg} ${style.ring}`}>
          {post.category}
        </span>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-ink-border pb-6">
          <img src={post.author.avatar} alt={post.author.name} className="h-11 w-11 rounded-full object-cover" />
          <div>
            <div className="text-sm font-bold text-white">{post.author.name}</div>
            <div className="text-xs text-muted-soft">{post.author.role}</div>
          </div>
          <span className="h-1 w-1 rounded-full bg-muted-soft" />
          <span className="text-xs text-muted-soft">{formatDate(post.date)}</span>
          <span className="h-1 w-1 rounded-full bg-muted-soft" />
          <span className="text-xs text-muted-soft">{post.readTime}</span>
        </div>

        <img
          src={post.image}
          alt={post.title}
          className="mt-8 aspect-video w-full rounded-2xl border border-ink-border object-cover"
        />

        <div className="prose-adasa mt-8">
          {paragraphs.map((para, i) =>
            para.startsWith("## ") ? (
              <h2 key={i}>{para.replace("## ", "")}</h2>
            ) : (
              <p key={i}>{para}</p>
            )
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-t border-ink-border pt-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink-border px-3 py-1 text-xs text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <h2 className="mb-6 font-display text-2xl font-extrabold text-white">مقالات ذات صلة</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard
                key={p.id}
                post={p}
                categoryColor={categories.find((c) => c.name === p.category)?.color}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
