// frontend/src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EmployeeList from "./pages/EmployeeList";
import EmployeeForm from "./pages/EmployeeForm";
import NavBar from "./components/NavBar";
import "./App.css";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
      <Router>
        <div className="app-container">
          <NavBar />
          <main className="app-main">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                  path="/employees"
                  element={
                    <ProtectedRoute>
                      <EmployeeList />
                    </ProtectedRoute>
                  }
              />
              <Route
                  path="/employees/new"
                  element={
                    <ProtectedRoute>
                      <EmployeeForm mode="create" />
                    </ProtectedRoute>
                  }
              />
              <Route
                  path="/employees/:id"
                  element={
                    <ProtectedRoute>
                      <EmployeeForm mode="edit" />
                    </ProtectedRoute>
                  }
              />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
  );
}

export default App;
