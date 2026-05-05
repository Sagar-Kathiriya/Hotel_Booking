import "./Header.css";
import {NavLink} from "react-router";

export default function Header() {


    const NAV_LINKS = [
        {to: "/", label: "Home"},
        {to: "/rooms", label: "Rooms"},
    ];

    return (
        <header className="header">
            <nav>
                <ul className="nav-links">
                    {NAV_LINKS.map(
                        link => (
                            <li key={link.to}>
                                <NavLink to={link.to}>{link.label}</NavLink>
                            </li>
                        )
                    )}
                </ul>
            </nav>
        </header>
    );

}