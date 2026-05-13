import { useMemo, useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Download, RotateCcw } from 'lucide-react';
import AnchorRadarChart from '../components/AnchorRadarChart';
import Button from '../components/Button';
import Header from '../components/Header';
import ReportSection from '../components/ReportSection';
import ScoreBreakdown from '../components/ScoreBreakdown';
import { generateCounselingReport } from '../logic/reportGenerator';
import { useAssessment } from '../logic/AssessmentContext';
import { isAssessmentComplete } from '../logic/scoring';
import { exportResultsPdf } from '../utils/pdfExport';

function Bullets({ items }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-steel-50 px-3 py-2 text-steel-700">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ResultsPage() {
  const chartRef = useRef(null);
  const { answers, resetAssessment, results } = useAssessment();
  const complete = isAssessmentComplete(answers);
  const report = useMemo(() => generateCounselingReport(results), [results]);

  if (!complete) {
    return <Navigate to="/assessment" replace />;
  }

  const { ranked, primary, secondary } = results;

  function downloadPdf() {
    const chartCanvas = chartRef.current?.canvas || null;
    exportResultsPdf({ ranked, primary, secondary, chartCanvas });
  }

  return (
    <div className="min-h-screen bg-steel-50">
      <Header />
      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-signal-600">Results Dashboard</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Your Career Anchor Profile
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-steel-600">
              This dashboard translates your questionnaire responses into ranked career motives, counseling insight,
              and practical career planning recommendations.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="secondary" onClick={downloadPdf}>
              <Download size={17} /> Download PDF
            </Button>
            <Link
              to="/assessment"
              onClick={resetAssessment}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-50 px-5 py-3 text-sm font-bold text-navy-800 transition hover:bg-navy-100"
            >
              <RotateCcw size={17} /> Retake
            </Link>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <section className="panel p-6">
            <p className="text-sm font-bold uppercase tracking-wide text-steel-500">Primary Anchor</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy-900">{primary.name}</h2>
            <p className="mt-4 text-sm leading-7 text-steel-600">{primary.summary}</p>
          </section>
          <section className="panel p-6">
            <p className="text-sm font-bold uppercase tracking-wide text-steel-500">Secondary Anchor</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy-900">{secondary.name}</h2>
            <p className="mt-4 text-sm leading-7 text-steel-600">{secondary.summary}</p>
          </section>
          <section className="panel bg-navy-900 p-6 text-white">
            <p className="text-sm font-bold uppercase tracking-wide text-navy-100">Profile Theme</p>
            <h2 className="mt-3 text-2xl font-extrabold">{report.combinedTheme}</h2>
            <p className="mt-4 text-sm leading-7 text-navy-100">{report.counselingPosition}</p>
          </section>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="panel p-6">
            <h2 className="text-lg font-extrabold text-navy-900">Radar Visualization</h2>
            <AnchorRadarChart ref={chartRef} ranked={ranked} />
          </section>
          <section className="panel p-6">
            <h2 className="text-lg font-extrabold text-navy-900">Complete Score Breakdown</h2>
            <div className="mt-5">
              <ScoreBreakdown ranked={ranked} />
            </div>
          </section>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <ReportSection title="Personalized Career Summary">
            <p>{report.executiveSummary}</p>
            <p className="mt-4">{report.interpretation}</p>
          </ReportSection>
          <ReportSection title="Strengths">
            <Bullets items={primary.strengths} />
          </ReportSection>
          <ReportSection title="Workplace Friction Points">
            <Bullets items={primary.frictions} />
          </ReportSection>
          <ReportSection title="Ideal Work Environments">
            <Bullets items={primary.environments} />
          </ReportSection>
          <ReportSection title="Recommended Career Paths">
            <Bullets items={primary.paths} />
          </ReportSection>
          <ReportSection title="Career Pivot Suggestions">
            <Bullets items={primary.pivots} />
          </ReportSection>
        </div>

        <section className="panel mt-5 p-6">
          <h2 className="text-lg font-extrabold text-navy-900">Development Recommendation</h2>
          <p className="mt-4 text-sm leading-7 text-steel-700">{primary.development}</p>
        </section>
      </main>
    </div>
  );
}
