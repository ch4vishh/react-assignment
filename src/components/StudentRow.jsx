import { useState, useRef } from 'react';

function StudentRow({ student, onUpdate }) {
  const [inputScore, setInputScore] = useState(student.score);
  const [flashing, setFlashing] = useState(false);
  const timerRef = useRef(null);

  const isPassing = student.score >= 50;

  const handleSave = () => {
    const val = Number(inputScore);
    if (isNaN(val) || val < 0 || val > 100) return;
    onUpdate(student.id, val);

    if (timerRef.current) clearTimeout(timerRef.current);
    setFlashing(true);
    timerRef.current = setTimeout(() => setFlashing(false), 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
  };

  return (
    <div
      className={`student-row ${isPassing ? 'student-row--pass' : 'student-row--fail'} ${
        flashing ? 'student-row--flash' : ''
      }`}
    >
      <div className="student-name">{student.name}</div>

      <div className="student-score">{student.score}</div>

      <div>
        <span className={`badge ${isPassing ? 'badge--pass' : 'badge--fail'}`}>
          <span className="badge__dot" />
          {isPassing ? 'Pass' : 'Fail'}
        </span>
      </div>

      <div className="update-cell">
        <input
          type="number"
          className="update-input"
          value={inputScore}
          min="0"
          max="100"
          onChange={(e) => setInputScore(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn-save" onClick={handleSave}>
          Save
        </button>
      </div>
    </div>
  );
}

export default StudentRow;