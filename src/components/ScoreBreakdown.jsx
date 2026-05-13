export default function ScoreBreakdown({ ranked }) {
  return (
    <div className="space-y-4">
      {ranked.map((anchor, index) => (
        <div key={anchor.id}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-steel-900">
                {index + 1}. {anchor.name}
              </p>
              <p className="text-xs text-steel-500">{anchor.description}</p>
            </div>
            <p className="shrink-0 text-sm font-extrabold text-navy-800">{anchor.score}/15</p>
          </div>
          <div className="h-2 rounded-full bg-steel-100">
            <div
              className="h-2 rounded-full bg-navy-700 transition-all duration-700"
              style={{ width: `${anchor.percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
