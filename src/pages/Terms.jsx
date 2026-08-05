import { siteInfo } from "../data";
const sections = [
  {
    title: "قبول الشروط",
    body: `باستخدامك لموقع ${siteInfo.name} فأنت توافق على الالتزام بشروط الاستخدام الموضحة في هذه الصفحة.`,
  },
  {
    title: "المحتوى",
    body: "كل المقالات والصور المنشورة على الموقع هي لأغراض تعليمية وإرشادية، ولا يجوز إعادة نشرها دون إذن.",
  },
  {
    title: "مسؤولية المستخدم",
    body: "أنت مسؤول عن أي تفاعل تقوم به على الموقع، ونطلب منك الالتزام بالاحترام المتبادل في أي تعليقات أو مراسلات.",
  },
  {
    title: "التعديلات",
    body: "نحتفظ بحقنا في تعديل هذه الشروط في أي وقت، وسيتم نشر أي تحديثات على هذه الصفحة.",
  },
];
export default function Terms() {
  return (
    <div className="page-backdrop">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <span className="text-xs font-bold text-ember-500">شروط الاستخدام</span>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
          شروط استخدام {siteInfo.name}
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
