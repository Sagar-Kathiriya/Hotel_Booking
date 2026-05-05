import Header from "../components/header/Header.jsx";
import {Outlet} from "react-router";
import "../index.css"

export default function AppLayout() {
    return (
      <>
        <Header />
          <main className="app-content">
              <Outlet />
          </main>
      </>
    );
}