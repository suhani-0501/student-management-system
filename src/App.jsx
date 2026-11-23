import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentConfirmation from "./components/StudentConfirmation";
import { useState, useEffect } from "react";

function App(){
  const [page, setPage] = useState("list");
  const [studentData, setStudentData] = useState({});
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

useEffect(() => {
  localStorage.setItem("students", JSON.stringify(students));
}, [students]);
  const [searchResults, setSearchResults] = useState(null);

  const [editingIndex, setEditingIndex] = useState(null);

  const handleUpdate = (student, index) => {
    setStudentData(student);
    setEditingIndex(index);
    setPage("form");
  };

  const handleDelete = (registration) => {
    const updatedStudents = students.filter(
      (student) => student.registration !== registration
    );

    setStudents(updatedStudents);
  };
  const handleSearch = (searchText) => {
    console.log("Search Clicked: ", searchText);

    const results = students.filter((student) =>
    student.name.toLowerCase().includes(searchText.toLowerCase()));

    console.log("filtered resutls: ", results);
    setSearchResults(results);
  };

  const newIdd = `STU${String(
    Math.max(0, ...students.map((s) => Number(s.registration.replace("STU", "")))) + 1
  ).padStart(3, "0")}`;
  return (
    <div>
      {page === "list" && (
        <StudentList 
          onAddStudent={() => {
            const newId = `STU${String(
              Math.max(
                0,
                ...students.map((s) =>
                  Number(s.registration.replace("STU", ""))
                )
              ) + 1
            ).padStart(3, "0")}`;

            setStudentData({ registration: newId });
            setPage("form");
          }}
        students={students}
        onUpdateStudent={handleUpdate}
        onDeleteStudent={handleDelete}
        onSearch={handleSearch}
        searchResults={searchResults}
        />
      )}

      {page === "form" && (
      <div>
        <StudentForm
          initialData={studentData}
          onNext={(student) => {
            setStudentData(student);
            setPage("confirmation");
          }}
        />
        <button
          className="back-button"
          onClick={() => setPage("list")}
        >
          ← Back
        </button>
      </div>
    )}

    {page === "confirmation" && (
      <StudentConfirmation 
      student={studentData}
      onEdit={() => setPage("form")}
      onSubmit={() => {
        if(editingIndex !== null){
          const updatedStudents = [...students];
          updatedStudents[editingIndex] = studentData;
          setStudents(updatedStudents);
          setEditingIndex(null);
        }
        else{
          setStudents([...students, studentData]);
        }
        setPage("list");
      }}
      />
    )}
    </div>
  );
  
}

export default App;