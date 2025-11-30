import {useNavigate, Link, useLocation } from "react-router-dom";

function NavBar(){
    const navigate = useNavigate();
    const location =useLocation();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };
    return(
        <header className="navbar">
            <div className="navbar-left">
                <span className="navbar-brand">Employee Manager</span>
                {token &&(
                    <nav>
                        <Link to="/employee"
                              className={`nav-link ${location.pathname.startsWith("/employees") ? "active" : ""}`}>
                            Employees
                        </Link>
                    </nav>
                )}
            </div>
            <div className="navbar-right">
                {!token && (
                    <>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/signup" className="nav-link">Sign Up</Link>
                    </>
                )}
                {token && (
                    <button onClick={handleLogout} className="btn btn-secondory">
                        Logout
                    </button>
                )}
            </div>
        </header>
    )
}

export default NavBar;