// src/components/RuleList.jsx
import RuleCard from "./RuleCard";

export default function RuleList({ rules, compliantIds, onToggleCompliant }) {
  if (rules.length === 0) return <p>No se encontraron normas.</p>;
  return (
    <section aria-live="polite">
      {rules.map(rule => (
        <RuleCard
          key={rule.id}
          rule={rule}
          isCompliant={compliantIds.has(rule.id)}
          onToggle={() => onToggleCompliant(rule.id)}
        />
      ))}
    </section>
  );
}