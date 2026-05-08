export default function UnitSelector({ units, onSelectUnit }) {
  return (
    <div className="unit-selector">
      <h1>📚 Quiz Master</h1>
      <p>Select a unit to start the quiz</p>
      <div className="units-grid">
        {units.map(unit => (
          <div
            key={unit.id}
            className="unit-card"
            onClick={() => onSelectUnit(unit.id)}
          >
            <h3>{unit.name}</h3>
            <p>{unit.count} Questions</p>
          </div>
        ))}
      </div>
    </div>
  );
}
