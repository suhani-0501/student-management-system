import { useState } from "react";
import "./StudentForm.css";
function StudentForm( {onNext, initialData} ){
    console.log("initial data: ", initialData);
    const [name, setName] = useState(initialData.name || "");
    const [email, setEmail] = useState(initialData.email ||"");
    const [phone, setPhone] = useState(initialData.phone ||"");
    const [gender, setgender] = useState(initialData.gender ||"");
    const [DOB, setDOB] = useState(initialData.DOB ||"");
    const [year, setYear] = useState(initialData.year ||"");
    const [registration, setRegistration] = useState(initialData.registration ||"");
    const [address, setAddress] = useState(initialData.address ||"");
    const [course, setCourse] = useState(initialData.course ||"");

    const student = {
        name,
        email, 
        phone,
        gender,
        DOB,
        course,
        year,
        registration,
        address
    };

    return(
        <div>
        
        <div>
            <h3>Add Student Details</h3>
        </div>

        <div className="form">
            <form onSubmit={(e) => {
                e.preventDefault();
                onNext(student);
            }}>
                <label>Name: </label>
                <input type="text" placeholder="Enter full name" value={name} onChange={(e) => setName(e.target.value)} required/>
                

                <label>Email: </label>
                <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                

                <label>Phone: </label>
                <input type="number" value={phone} onChange={(e) => setPhone(e.target.value)} required/>

                <label>Gender: </label>
                <select value={gender} onChange={(e) => setgender(e.target.value)}>
                    <option value = "">Select Gender</option>
                    <option value = "Male">Male</option>
                    <option value = "Female">Female</option>
                    <option value = "Other">Other</option>
                </select>

                <label>Date of Birth: </label>
                <input type="date" value={DOB} onChange={(e) => setDOB(e.target.value)} required/>

                <label>Course: </label>
                <select value={course} onChange={(e) => setCourse(e.target.value)} required>
                    <option value="">Select Course</option>
                    <option value="CSE(DS)">CSE(DS)</option>
                    <option value="CSE(AI)">CSE(AI)</option>
                    <option value="Civil">Civil</option>
                    <option value="EE">EE</option>
                    <option value="Mechanical">Mechanical</option>
                </select>

                <label>Year: </label>
                <select value={year} onChange={(e) => setYear(e.target.value)} required>
                    <option value="">Select Year</option>
                    <option value="23">2023-2027</option>
                    <option value="24">2024-2028</option>
                    <option value="25">2025-2029</option>
                    <option value="26">2026-2030</option>
                </select>

                <label>Registration: </label>
                <input type="number" value={registration} onChange={(e) => setRegistration(e.target.value)} required/>

                <label>Address: </label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required/>

                <label>Student ID:</label>
                <input type="text" value={registration} readOnly/>

                <button type="submit">Next</button>

            </form>
        </div>
        </div>
    );
}

export default StudentForm;