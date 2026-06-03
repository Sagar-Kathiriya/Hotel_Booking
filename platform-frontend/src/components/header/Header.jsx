import "./Header.css";
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Header() {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const NAV_LINKS = [
        { to: "/", label: "Home" },
        { to: "/rooms", label: "Rooms" },
    ];

    const handleLogout = () => {
        signOut();
        navigate("/");
    };

    return (
        <header className="header">
            <nav className="header-nav">
                <ul className="nav-links">
                    {NAV_LINKS.map(link => (
                        <li key={link.to}>
                            <NavLink to={link.to}>{link.label}</NavLink>
                        </li>
                    ))}
                </ul>
                <ul className="nav-links nav-auth">
                    {user ? (
                        <>
                            <li><NavLink to="/my-bookings">My Bookings</NavLink></li>
                            <li className="nav-greeting">Hi, {user.firstName}</li>
                            <li>
                                <button className="nav-logout-btn" onClick={handleLogout}>
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li><NavLink to="/login">Login</NavLink></li>
                            <li><NavLink to="/register">Register</NavLink></li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    );
}
