/**
 * FilterBar — Görev filtreleme çubuğu bileşeni.
 *
 * Props:
 *  - filter:     Aktif filtre ("all", "pending", "completed")
 *  - onFilter:   Filtre değiştirme fonksiyonu
 *  - counts:     Görev sayıları { all, pending, completed }
 */
const FilterBar = ({ filter, onFilter, counts }) => {
  const filters = [
    { key: "all", label: "Tümü", icon: "📋" },
    { key: "pending", label: "Bekleyenler", icon: "⏳" },
    { key: "completed", label: "Tamamlananlar", icon: "✅" },
  ];

  return (
    <div className="filter-bar">
      {filters.map((f) => (
        <button
          key={f.key}
          className={`filter-bar__button ${filter === f.key ? "filter-bar__button--active" : ""}`}
          onClick={() => onFilter(f.key)}
        >
          <span className="filter-bar__icon">{f.icon}</span>
          <span className="filter-bar__label">{f.label}</span>
          <span className="filter-bar__count">{counts[f.key] ?? 0}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
