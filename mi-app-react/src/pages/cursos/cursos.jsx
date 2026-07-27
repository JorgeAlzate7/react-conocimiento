import TarjetaCurso from "../../components/TarjetaCurso/TarjetaCurso";

function Cursos() {
  return (
    <div>
      <h2>Cursos</h2>

      <TarjetaCurso
        nombre="React"
        descripcion="Desarrollo Front-End"
      />

      <TarjetaCurso
        nombre="Java"
        descripcion="Programación Orientada a Objetos"
      />

      <TarjetaCurso
        nombre="Bases de Datos"
        descripcion="SQL y Modelado"
      />
    </div>
  );
}

export default Cursos;