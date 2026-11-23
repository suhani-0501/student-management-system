
import "./StudentConfirmation.css";

function StudentConfirmation({ student, onEdit, onSubmit }) {
    return (
        <div className="confirmation-page">
            <div className="confirmation-card">

                <div className="confirmation-header">
                    <h2>Student Confirmation</h2>
                </div>

                <div className="confirmation-content">

                    <p className="confirmation-message">
                        Please read details before submitting
                    </p>

                    <div className="student-details">

                        <div className="detail-item">
                            <label>Student ID</label>
                            <p>{student.registration}</p>
                        </div>

                        <div className="detail-item">
                            <label>Full Name</label>
                            <p>{student.name}</p>
                        </div>

                        <div className="detail-item">
                            <label>Email</label>
                            <p>{student.email}</p>
                        </div>

                        <div className="detail-item">
                            <label>Phone</label>
                            <p>{student.phone}</p>
                        </div>

                        <div className="detail-item">
                            <label>Gender</label>
                            <p>{student.gender}</p>
                        </div>

                        <div className="detail-item">
                            <label>Date of Birth</label>
                            <p>{student.DOB}</p>
                        </div>

                        <div className="detail-item">
                            <label>Course</label>
                            <p>{student.course}</p>
                        </div>

                        <div className="detail-item">
                            <label>Year of Study</label>
                            <p>{student.year}</p>
                        </div>

                        <div className="detail-item">
                            <label>Address</label>
                            <p>{student.address || "Not provided"}</p>
                        </div>

                    </div>

                    <div className="confirmation-actions">
                        <button
                            className="edit-button"
                            onClick={onEdit}
                        >
                            ← Edit
                        </button>

                        <button
                            className="submit-button"
                            onClick={onSubmit}
                        >
                            Submit →
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default StudentConfirmation;
