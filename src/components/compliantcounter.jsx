// src/components/CompliantCounter.jsx
export default function CompliantCounter({ count, total }) {
  return (
    <div role="status" aria-live="polite">
      {count} / {total} normas cumplidas
    </div>
  );
}