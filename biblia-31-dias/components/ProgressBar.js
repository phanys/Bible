export default function ProgressBar({ valor, total, rotulo }) {
  const pct = total ? Math.round((valor / total) * 100) : 0;
  return (
    <div className="barra" role="progressbar" aria-label={rotulo} aria-valuemin={0} aria-valuemax={total} aria-valuenow={valor}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
