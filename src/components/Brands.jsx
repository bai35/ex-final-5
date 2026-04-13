import '../styles/Brands.css';

function Brands() {
  const brands = ['SALI', 'JUSTOOLS', 'TOYAKI', 'VAINSA', 'SPALUX', 'BOSCH', 'STANLEY', 'DEWALT'];
  return (
    <section className="brands-section">
      <div className="brands-inner">
        <span className="brands-label">Marcas</span>
        <div className="brands-divider" />
        <div className="brands-scroll">
          {brands.map((b) => (
            <button key={b} className="brand-chip">{b}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Brands;
