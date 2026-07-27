import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

function Layout() {
  return (
    <>
      <header>
        <h1>Institución Educativa ADSO</h1>
      </header>

      <Navbar />

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;