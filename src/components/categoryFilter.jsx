// src/components/CategoryFilter.jsx
export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <label>
      Filtrar por categoría:
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label="Filtrar por categoría">
        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>
    </label>
  );
}