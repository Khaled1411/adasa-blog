import { Link } from "react-router-dom";
import { getCategoryStyle } from "../utils/categoryColors";
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
export default function PostCard({ post, categoryColor, view = "grid" }) {
  const style = getCategoryStyle(categoryColor);
  if (view === "list") {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group flex flex-col gap-4 overflow-hidden rounded-2xl border border-ink-border bg-ink-surface p-3 transition-colors hover:border-ember-500/40 sm:flex-row"
      >
        <div className="sm:w-56 shrink-0 overflow-hidden rounded-xl">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center py-1 pl-1">
          <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ring-1 ${style.text} ${style.bg} ${style.ring}`}>
            {post.category}
          </span>
          <h3 className="mt-3 font-display text-lg font-extrabold text-white group-hover:text-ember-400 transition-colors clamp-2">
            {post.title}
          </h3>
          <p className="mt-2 text-sm leading-7 text-muted clamp-2">{post.excerpt}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-soft">
            <span>{post.author.name}</span>
            <span className="h-1 w-1 rounded-full bg-muted-soft" />
            <span>{formatDate(post.date)}</span>
            <span className="h-1 w-1 rounded-full bg-muted-soft" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </Link>
    );
  }
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-border bg-ink-surface transition-colors hover:border-ember-500/40"
    >
      <div className="relative overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold ring-1 backdrop-blur-sm ${style.text} ${style.bg} ${style.ring}`}
        >
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-extrabold text-white group-hover:text-ember-400 transition-colors clamp-2">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-muted clamp-3">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-3 border-t border-ink-border pt-4 text-xs text-muted-soft">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="text-muted">{post.author.name}</span>
          <span className="h-1 w-1 rounded-full bg-muted-soft" />
          <span>{post.readTime}</span>
        </div>
      </div>
    </Link>
  );
}
