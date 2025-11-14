import React, { useState, useMemo } from "react";
import { rules as initialRules } from "./data/rules";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import RuleList from "./components/RuleList";
import CompliantCounter from "./components/CompliantCounter";
import ProgressBar from "./components/ProgressBar";

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [compliantIds, setCompliantIds] = useState(new Set()); // ids marcados como compliant

  const toggleCompliant = (id) => {
    setCompliantIds(prev => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  };

  const filtered = useMemo(() => {
    return initialRules.filter(r => {
      const matchesQuery = (r.title + " " + r.category).toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All" || r.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  const total = initialRules.length;
  const compliantCount = compliantIds.size;

  return (
    <div className="app-container">
      <Header />
      <div className="controls">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter
          categories={["All", ...Array.from(new Set(initialRules.map(r => r.category)))]}
          value={category}
          onChange={setCategory}
        />
        <CompliantCounter count={compliantCount} total={total} />
      </div>

      <RuleList
        rules={filtered}
        compliantIds={compliantIds}
        onToggleCompliant={toggleCompliant}
      />

      <ProgressBar value={(compliantCount / total) * 100} />
    </div>
  );
}

export default App;