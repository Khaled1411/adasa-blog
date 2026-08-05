import { siteInfo, categories, posts } from "../data";

export default function About() {
  return (
    <div className="page-backdrop">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <span className="text-xs font-bold text-ember-500">من نحن</span>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
          قصة {siteInfo.name}
        </h1>
        <p className="mt-5 text-base leading-8 text-muted">{siteInfo.description}</p>

        <div className="mt-10 grid grid-cols-3 gap-4">
          {[
            { v: categories.length, l: "تصنيفات" },
            { v: posts.length, l: "مقالة منشورة" },
            { v: new Set(posts.map((p) => p.author.name)).size, l: "كاتب متخصص" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-ink-border bg-ink-surface p-5 text-center">
              <div className="font-display text-2xl font-extrabold text-ember-500">{s.v}</div>
              <div className="mt-1 text-xs text-muted-soft">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-4 text-sm leading-8 text-muted">
          <p>
            بدأت {siteInfo.name} كمساحة بسيطة لمشاركة تجارب عملية في التصوير الفوتوغرافي، وتطورت
            لتصبح مرجعاً يجمع مصورين محترفين وهواة حول نفس الشغف: توثيق اللحظة بأفضل شكل ممكن.
          </p>
          <p>
            فريقنا مكوّن من مصورين متخصصين في مجالات مختلفة، من البورتريه للمناظر الطبيعية، وكل
            واحد فيهم بيشارك خبرته في مقالات عملية بعيدة عن التعقيد النظري.
          </p>
        </div>
      </div>
    </div>
  );
}
