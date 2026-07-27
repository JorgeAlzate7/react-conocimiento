function TarjetaCurso({ nombre, descripcion }) {
  return (
    <div className="tarjeta">
      <h3>{nombre}</h3>
      <p>{descripcion}</p>
    </div>
  );
}

export default TarjetaCurso;