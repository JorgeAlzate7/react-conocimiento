import { Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout/Layout";

import Inicio from "./pages/Inicio/inicio";
import Cursos from "./pages/cursos/cursos";
import Contacto from "./pages/contacto/contacto";
import AcercaDe from "./pages/AcercaDe/AcercaDe";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        <Route index element={<Inicio />} />

        <Route path="cursos" element={<Cursos />} />

        <Route path="contacto" element={<Contacto />} />

        <Route path="acercade" element={<AcercaDe />} />

      </Route>

    </Routes>
  );
}

export default App;