function Servicios() {
  const servicios = [
    { icono: '🔌', titulo: 'Electricidad', texto: 'Instalaciones, cortocircuitos, luminarias.' },
    { icono: '🚿', titulo: 'Plomería', texto: 'Fugas, grifería, sanitarios, desagües.' },
    { icono: '🪚', titulo: 'Carpintería', texto: 'Puertas, muebles, cocinas integrales.' },
    { icono: '🎨', titulo: 'Pintura', texto: 'Interiores, exteriores, humedad.' },
  ];

  return (
    <section className="servicios">
      <h2 className="title">Servicios Destacados</h2>
      <div className="grid">
        {servicios.map((servicio, index) => (
          <div className="card" key={index}>
            <h3 className="title_servicios">{servicio.icono} {servicio.titulo}</h3>
            <p>{servicio.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Servicios;
