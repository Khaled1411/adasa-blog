import { siteInfo } from "../data";
const sections = [
  {
    title: "البيانات التي نجمعها",
    body: "لا يقوم الموقع بجمع أي بيانات شخصية حساسة. أي بيانات يتم إدخالها (مثل البحث) تُستخدم فقط لتحسين تجربتك أثناء التصفح.",
  },
  {
    title: "ملفات تعريف الارتباط",
    body: "قد نستخدم ملفات تعريف ارتباط بسيطة لحفظ تفضيلاتك مثل طريقة عرض المقالات (شبكي أو قائمة).",
  },
  {
    title: "مشاركة البيانات",
    body: "نحن لا نبيع أو نشارك أي بيانات مع أطراف ثالثة لأغراض تسويقية.",
  },
  {
    title: "تواصل معنا",
    body: `لو عندك أي استفسار بخصوص الخصوصية، تقدر تتواصل معنا على ${siteInfo.email}.`,
  },
];
export default function Privacy() {
  return (
    <div className="page-backdrop">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <span className="text-xs font-bold text-ember-500">سياسة الخصوصية</span>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
          سياسة خصوصية {siteInfo.name}
        </h1>
        <div className="mt-8 space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg font-extrabold text-white">{s.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
