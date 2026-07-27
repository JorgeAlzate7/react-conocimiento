import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/cursos">Cursos</NavLink>
      <NavLink to="/contacto">Contacto</NavLink>
      <NavLink to="/acercade">Acerca de</NavLink>
    </nav>
  );
}

export default Navbar;