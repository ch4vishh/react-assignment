import StudentRow from './StudentRow';

function StudentTable({ students, onUpdate }) {
  return (
    <div className="card table-card">
      <div className="table-header">
        <span className="table-header__title">Student Records</span>
        <span className="table-header__count">{students.length} entries</span>
      </div>

      <div className="col-headers">
        <div className="col-header">Name</div>
        <div className="col-header">Score</div>
        <div className="col-header">Status</div>
        <div className="col-header">Update</div>
      </div>

      <div className="students-list">
        {students.map((student) => (
          <StudentRow key={student.id} student={student} onUpdate={onUpdate} />
        ))}
      </div>
    </div>
  );
}

export default StudentTable;
