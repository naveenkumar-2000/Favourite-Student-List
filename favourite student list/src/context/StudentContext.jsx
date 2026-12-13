import { createContext, useContext, useState } from "react";

const StudentContext = createContext();

// Student details stored as an array of objects
export const students = [
  { id: 101, name: "Aarav Kumar", roll: "CS001" },
  { id: 102, name: "Divya Lakshmi", roll: "CS002" },
  { id: 103, name: "Karthik Raja", roll: "CS003" },
  { id: 104, name: "Meena Sundaram", roll: "CS004" },
  { id: 105, name: "Naveen Prakash", roll: "CS005" },
];

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    // Prevent duplicates
    setFavourites((prev) =>
      prev.some((s) => s.id === student.id) ? prev : [...prev, student]
    );
  };

  const removeFavourite = (id) => {
    setFavourites((prev) => prev.filter((s) => s.id !== id));
  };

  const isFavourite = (id) => favourites.some((s) => s.id === id);

  return (
    <StudentContext.Provider
      value={{ favourites, addFavourite, removeFavourite, isFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}

// Custom hook so components just call useStudents()
export function useStudents() {
  return useContext(StudentContext);
}
