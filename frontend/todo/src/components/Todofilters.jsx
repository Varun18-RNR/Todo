const FILTERS = ["all", "active", "done"];

export default function TodoFilters({ filter, onFilter }) {
  const getIndicatorPosition = () => {
    const index = FILTERS.indexOf(filter);
    if (index === -1) return 0;
    return `${index * 100}%`;
  };

  return (
    <div className="filters">
      <div 
        className="filter-indicator" 
        style={{ 
          width: 'calc(33.333% - 4px)',
          transform: `translateX(calc(${getIndicatorPosition()} + ${FILTERS.indexOf(filter) * 4}px))`
        }} 
      ></div>
      {FILTERS.map((f) => (
        <button
          key={f}
          className={filter === f ? "active" : ""}
          onClick={() => onFilter(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}