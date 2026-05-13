export default function ProgressBar({ value }) {
  return (
    <div className="h-3 overflow-hidden rounded-full bg-steel-100" aria-label={`Assessment ${value}% complete`}>
      <div
        className="h-full rounded-full bg-signal-500 transition-all duration-500 ease-out"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
