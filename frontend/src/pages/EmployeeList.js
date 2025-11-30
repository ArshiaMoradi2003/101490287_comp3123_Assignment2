// frontend/src/pages/EmployeeList.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [department, setDepartment] = useState("");
    const [position, setPosition] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const res = await api.get("/employees");
            setEmployees(res.data);
        } catch (err) {
            setError("Failed to load employees");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        setError("");
        try {
            setLoading(true);
            const res = await api.get("/employees/search", {
                params: {
                    department: department || undefined,
                    position: position || undefined,
                },
            });
            setEmployees(res.data);
        } catch (err) {
            setError("Search failed");
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setDepartment("");
        setPosition("");
        fetchEmployees();
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;
        try {
            await api.delete(`/employees/${id}`);
            setEmployees(prev => prev.filter(e => e.employee_id !== id));
        } catch (err) {
            console.error(err);
            alert("Failed to delete employee.");
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2>Employees</h2>
                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/employees/new")}
                >
                    Add Employee
                </button>
            </div>

            <form className="form inline-form" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Department"
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Position"
                    value={position}
                    onChange={e => setPosition(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">Search</button>
                <button type="button" className="btn btn-secondary" onClick={handleClear}>
                    Clear
                </button>
            </form>

            {error && <p className="error-text">{error}</p>}
            {loading && <p>Loading...</p>}

            {!loading && employees.length === 0 && (
                <p className="helper-text">No employees found.</p>
            )}

            {employees.length > 0 && (
                <table className="table">
                    <thead>
                    <tr>
                        <th>Profile</th>
                        <th>First</th>
                        <th>Last</th>
                        <th>Email</th>
                        <th>Position</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Joined</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {employees.map(emp => (
                        <tr key={emp.employee_id}>
                            <td>
                                {emp.profile_image && (
                                    <img
                                        src={emp.profile_image}
                                        alt="profile"
                                        className="avatar"
                                    />
                                )}
                            </td>
                            <td>{emp.first_name}</td>
                            <td>{emp.last_name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.position}</td>
                            <td>{emp.department}</td>
                            <td>{emp.salary}</td>
                            <td>{emp.date_of_joining?.slice(0, 10)}</td>
                            <td>
                                <button
                                    className="btn btn-secondary small"
                                    onClick={() => navigate(`/employees/${emp.employee_id}`)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger small"
                                    onClick={() => handleDelete(emp.employee_id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default EmployeeList;
