// frontend/src/pages/EmployeeForm.js
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function EmployeeForm({ mode }) {
    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        position: "",
        salary: "",
        department: "",
        date_of_joining: "",
    });
    const [file, setFile] = useState(null);
    const [existingImage, setExistingImage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (mode === "edit" && id) {
            api.get(`/employees/${id}`)
                .then(res => {
                    const e = res.data;
                    setForm({
                        first_name: e.first_name || "",
                        last_name: e.last_name || "",
                        email: e.email || "",
                        position: e.position || "",
                        salary: e.salary || "",
                        department: e.department || "",
                        date_of_joining: e.date_of_joining
                            ? e.date_of_joining.slice(0, 10)
                            : "",
                    });
                    setExistingImage(e.profile_image || "");
                })
                .catch(err => {
                    setError("Failed to load employee");
                });
        }
    }, [mode, id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = new FormData();
            Object.entries(form).forEach(([key, value]) => data.append(key, value));
            if (file) {
                data.append("profile_image", file);
            }

            if (mode === "edit") {
                await api.put(`/employees/${id}`, data, {
                });
            } else {
                await api.post("/employees", data, {
                });
            }

            navigate("/employees");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to save employee");
        }
    };

    return (
        <div className="card">
            <h2>{mode === "edit" ? "Edit Employee" : "Add Employee"}</h2>
            {error && <p className="error-text">{error}</p>}

            <form className="form" onSubmit={handleSubmit}>
                <label>
                    First Name
                    <input
                        name="first_name"
                        value={form.first_name}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Last Name
                    <input
                        name="last_name"
                        value={form.last_name}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Position
                    <input
                        name="position"
                        value={form.position}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Department
                    <input
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Salary
                    <input
                        type="number"
                        name="salary"
                        value={form.salary}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Date of Joining
                    <input
                        type="date"
                        name="date_of_joining"
                        value={form.date_of_joining}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Profile Picture
                    <input
                        type="file"
                        accept="image/*"
                        onChange={e => setFile(e.target.files[0])}
                    />
                </label>

                {existingImage && !file && (
                    <div className="preview">
                        <p>Current image:</p>
                        <img src={existingImage} alt="current profile" className="avatar" />
                    </div>
                )}

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        Save
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate("/employees")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EmployeeForm;
