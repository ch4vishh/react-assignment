function Stats({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 50).length;
  const avg =
    total === 0
      ? 0
      : Math.round(students.reduce((sum, s) => sum + s.score, 0) / total);

  return (
    <div className="card stats-card">
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-label">Total</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Passed</div>
          <div className="stat-value">{passed}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Avg Score</div>
          <div className="stat-value">{avg}</div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
