import { useStudents } from "../context/StudentContext";

function Favourites() {
  const { favourites, removeFavourite } = useStudents();

  return (
    <div className="page">
      <h2>Favourite Students</h2>

      {favourites.length === 0 ? (
        <p className="empty">No favourite students added yet</p>
      ) : (
        <ul className="list">
          {favourites.map((student) => (
            <li key={student.id} className="card">
              <div>
                <strong>{student.name}</strong>
                <p>Roll No: {student.roll}</p>
              </div>
              <button
                className="btn remove"
                onClick={() => removeFavourite(student.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Favourites;
