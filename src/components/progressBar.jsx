// src/components/ProgressBar.jsx
export default function ProgressBar({ value }) {
  const pct = Math.round(value);
  return (
    <div aria-hidden="false" aria-label={`Progreso ${pct} por ciento`}>
      <div className="progress-outer" style={{ width: "100%", background: "#eee", height: 12 }}>
        <div className="progress-inner" style={{ width: `${pct}%`, height: "100%" }} />
      </div>
      <small>{pct}% completado</small>
    </div>
  );
}