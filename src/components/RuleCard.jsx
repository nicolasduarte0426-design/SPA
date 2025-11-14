// src/components/RuleCard.jsx
export default function RuleCard({ rule, isCompliant, onToggle }) {
  return (
    <article className={`card ${isCompliant ? "compliant" : ""}`} aria-pressed={isCompliant}>
      <h3>{rule.title}</h3>
      <p><strong>{rule.category}</strong></p>
      <p>{rule.description}</p>

      {/* Área para composición flexible: children, notas, destacados */}
      <div className="card-actions">
        <button
          onClick={onToggle}
          aria-pressed={isCompliant}
          aria-label={`${isCompliant ? "Marcar como pendiente" : "Marcar como Compliant" } la norma ${rule.title}`}
        >
          {isCompliant ? "Compliant ✅" : "Marcar como Compliant"}
        </button>
      </div>
    </article>
  );
}