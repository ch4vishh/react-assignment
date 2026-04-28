import { useState } from 'react';
import './App.css';

import Header from './components/Header';
import AddStudentForm from './components/AddStudentForm';
import Stats from './components/Stats';
import StudentTable from './components/StudentTable';

const DEFAULT_STUDENTS = [
  { id: 1, name: 'Aman', score: 78 },
  { id: 2, name: 'Riya', score: 45 },
  { id: 3, name: 'Karan', score: 90 },
  { id: 4, name: 'Neha', score: 32 },
];

let nextId = DEFAULT_STUDENTS.length + 1;

function App() {
  const [students, setStudents] = useState(DEFAULT_STUDENTS);

  const addStudent = (name, score) => {
    setStudents((prev) => [...prev, { id: nextId++, name, score }]);
  };

  const updateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="app-wrapper">
      <Header />

      <main className="container">
        <AddStudentForm onAdd={addStudent} />
        <Stats students={students} />
        <StudentTable
          students={students}
          onUpdate={updateScore}
          onDelete={deleteStudent}
        />
      </main>

      <footer className="footer">
        Academic Terminal · Secure Session
      </footer>
    </div>
  );
}

export default App;
