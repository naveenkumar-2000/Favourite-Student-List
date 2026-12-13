import { students, useStudents } from "../context/StudentContext";

function StudentList() {
  const { addFavourite, isFavourite } = useStudents();

  return (
    <div className="page">
      <h2>Student List</h2>
      <ul className="list">
        {students.map((student) => (
          <li key={student.id} className="card">
            <div>
              <strong>{student.name}</strong>
              <p>Roll No: {student.roll}</p>
            </div>
            <button
              className="btn add"
              onClick={() => addFavourite(student)}
              disabled={isFavourite(student.id)}
            >
              {isFavourite(student.id) ? "Added ✓" : "Add to Favourite"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
