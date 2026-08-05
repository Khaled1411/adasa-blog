import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { posts, categories } from "../data";
import PostCard from "../components/PostCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ViewToggle from "../components/ViewToggle";
import Pagination from "../components/Pagination";
const PAGE_SIZE = 6;
export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "الكل");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  useEffect(() => {
    const params = {};
    if (category !== "الكل") params.category = category;
    if (query) params.q = query;
    if (page > 1) params.page = String(page);
    setSearchParams(params, { replace: true });
  }, [category, query, page]);
  useEffect(() => {
    const fromUrl = searchParams.get("category");
    if (fromUrl && fromUrl !== category) setCategory(fromUrl);
  }, []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "الكل" || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function handleQueryChange(v) {
    setQuery(v);
    setPage(1);
  }
  function handleCategoryChange(c) {
    setCategory(c);
    setPage(1);
  }
  return (
    <div className="page-backdrop">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="text-center">
          <span className="text-xs font-bold text-ember-500">المدونة</span>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
            كل المقالات
          </h1>
          <p className="mt-2 text-sm text-muted">
            {filtered.length} مقالة{query || category !== "الكل" ? " مطابقة لبحثك" : ""}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <SearchBar value={query} onChange={handleQueryChange} />
          <ViewToggle view={view} onChange={setView} />
        </div>

        <div className="mt-4">
          <CategoryFilter categories={categories} active={category} onChange={handleCategoryChange} />
        </div>
        {visible.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-dashed border-ink-border py-16 text-center">
            <p className="font-display text-lg font-extrabold text-white">لا توجد نتائج</p>
            <p className="mt-2 text-sm text-muted">
              جرّب كلمة بحث مختلفة أو اختر "الكل" من التصنيفات.
            </p>
          </div>
        ) : (
          <div
            className={
              view === "grid"
                ? "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                : "mt-8 flex flex-col gap-4"
            }
          >
            {visible.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                view={view}
                categoryColor={categories.find((c) => c.name === post.category)?.color}
              />
            ))}
          </div>
        )}
        <Pagination page={safePage} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  );
}
