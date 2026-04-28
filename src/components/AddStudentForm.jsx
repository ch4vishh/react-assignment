import { useState } from 'react';

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedScore = Number(score);

    if (!trimmedName) {
      setError('> ERROR: Student name is required.');
      return;
    }
    if (score === '' || isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) {
      setError('> ERROR: Score must be a number between 0 and 100.');
      return;
    }

    onAdd(trimmedName, parsedScore);
    setName('');
    setScore('');
    setError('');
  };

  return (
    <div className="card form-card">
      <div className="form-card__header">
        <span className="form-card__label">
          <span className="form-card__label-dot" />
          Register Student
        </span>
        <span className="form-card__new-entry">New Entry</span>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-card__body">
          <input
            className="form-input"
            type="text"
            placeholder="Student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="form-input form-score-input"
            type="number"
            placeholder="Score (0-100)"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            min="0"
            max="100"
          />
          <button type="submit" className="btn-add">+ Add</button>
        </div>
        {error && <div className="form-error">{error}</div>}
      </form>
    </div>
  );
}

export default AddStudentForm;
