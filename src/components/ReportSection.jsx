export default function ReportSection({ title, children }) {
  return (
    <section className="panel p-6">
      <h2 className="text-lg font-extrabold tracking-tight text-navy-900">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-steel-700">{children}</div>
    </section>
  );
}
