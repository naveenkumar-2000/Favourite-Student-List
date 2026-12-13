import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import Favourites from "./pages/Favourites";
import { useStudents } from "./context/StudentContext";
import "./App.css";

function App() {
  const { favourites } = useStudents();

  return (
    <>
      <nav className="navbar">
        <h1>Student Manager</h1>
        <div className="links">
          <Link to="/">Student List</Link>
          <Link to="/favourites">Favourites ({favourites.length})</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </>
  );
}

export default App;
