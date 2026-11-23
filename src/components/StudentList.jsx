
import SearchStudent from "./SearchStudent";
import "./StudentList.css";

function StudentList({
  onAddStudent,
  students,
  onDeleteStudent,
  onUpdateStudent,
  onSearch,
  searchResults
}) {
  const displayedStudents = searchResults ?? students ?? [];

  return (
    <div className="student-list-page">
      <h1>Student Management System</h1>

      <div className="student-search">
        <SearchStudent onSearch={onSearch} />
      </div>

      {searchResults !== null && displayedStudents.length === 0 ? (
        <h3 className="student-message">No Student Found</h3>
      ) : displayedStudents.length === 0 ? (
        <h3 className="student-message">
          You don't have any student details yet!
        </h3>
      ) : (
        <div className="student-table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Gender</th>
                <th>Date of Birth</th>
                <th>Course</th>
                <th>Year</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {displayedStudents.map((student, index) => (
                <tr key={student.registration}>
                  <td>{student.registration}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.address}</td>
                  <td>{student.gender}</td>
                  <td>{student.DOB}</td>
                  <td>{student.course}</td>
                  <td>{student.year}</td>
                  <td className="student-actions">
                    <button
                      className="update-btn"
                      onClick={() => onUpdateStudent(student, index)}
                    >
                      Update
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => onDeleteStudent(student.registration)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button className="add-student-btn" onClick={onAddStudent}>
        + Add Student
      </button>
    </div>
  );
}

export default StudentList;
