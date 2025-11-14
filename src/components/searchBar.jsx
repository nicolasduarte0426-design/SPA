// src/components/SearchBar.jsx
export default function SearchBar({ value, onChange }) {
  return (
    <label>
      Buscar:
      <input
        aria-label="Buscar normas"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="buscar por título o categoría..."
      />
    </label>
  );
}