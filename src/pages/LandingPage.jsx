import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, FileDown, LineChart, ShieldCheck } from 'lucide-react';
import Header from '../components/Header';

const capabilities = [
  {
    icon: ClipboardCheck,
    title: 'Structured Assessment',
    text: "A 24-item questionnaire maps responses to Schein's eight Career Anchors with transparent scoring."
  },
  {
    icon: LineChart,
    title: 'Analytical Dashboard',
    text: 'Radar visualization, ranked scores, and primary-secondary anchor interpretation support rapid counseling.'
  },
  {
    icon: FileDown,
    title: 'Professional PDF',
    text: 'Export a formatted counseling report with scores, insights, recommendations, and chart evidence.'
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-steel-50">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 subtle-grid opacity-70" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div className="flex flex-col justify-center">
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-md border border-navy-100 bg-navy-50 px-3 py-2 text-xs font-bold uppercase tracking-wide text-navy-800">
                <ShieldCheck size={16} />
                Psychometric career insight for HR teams
              </div>
              <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
                CareerAnchor AI
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-steel-600">
                A professional assessment platform based on Edgar Schein's Career Anchors framework. Evaluate career
                motives, identify primary and secondary anchors, and produce a practical counseling report for career
                planning, coaching, and workforce development.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/assessment"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-navy-700"
                >
                  Start Assessment <ArrowRight size={18} />
                </Link>
                <a
                  href="#method"
                  className="focus-ring inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-bold text-navy-800 ring-1 ring-inset ring-steel-200 transition hover:bg-steel-50"
                >
                  View Method
                </a>
              </div>
            </div>
            <div className="panel self-center p-5">
              <div className="rounded-lg bg-navy-900 p-6 text-white">
                <p className="text-sm font-semibold text-navy-100">Assessment Model</p>
                <p className="mt-2 text-3xl font-extrabold">8 anchors, 24 items</p>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                  {[
                    'Technical',
                    'Managerial',
                    'Autonomy',
                    'Security',
                    'Entrepreneurial',
                    'Service',
                    'Challenge',
                    'Lifestyle'
                  ].map((item) => (
                    <div key={item} className="rounded-md border border-white/10 bg-white/10 px-3 py-3 font-semibold">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  ['5-point', 'Likert scale'],
                  ['100%', 'Client-side'],
                  ['PDF', 'Exportable']
                ].map(([value, label]) => (
                  <div key={label} className="rounded-lg border border-steel-200 bg-steel-50 p-4">
                    <p className="text-2xl font-extrabold text-navy-900">{value}</p>
                    <p className="text-sm font-medium text-steel-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="method" className="mx-auto max-w-7xl px-5 py-14">
          <div className="grid gap-5 md:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <article key={title} className="panel p-6 transition hover:-translate-y-1 hover:shadow-card">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-navy-50 text-navy-800">
                  <Icon size={22} />
                </div>
                <h2 className="mt-5 text-lg font-extrabold text-navy-900">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-steel-600">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
