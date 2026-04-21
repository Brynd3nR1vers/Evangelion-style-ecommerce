import { Link, useParams } from 'react-router-dom';

const ItemListContainer = ({ greeting }) => {
  const { id } = useParams();
  
  // Base de datos expandida de NERV
  const productos = [
    { id: 1, name: "MAGI_CLOUD_OS", price: 450, category: "os" },
    { id: 2, name: "NEURAL_LINK_V2", price: 890, category: "neural" },
    { id: 3, name: "LCL_INTERFACE", price: 120, category: "os" },
    { id: 4, name: "S2_ENGINE_DRIVE", price: 5500, category: "neural" },
    { id: 5, name: "ENTRY_PLUG_SOFT", price: 300, category: "os" },
    { id: 6, name: "AT_FIELD_GEN", price: 1200, category: "security" }, // Nueva categoría Security
  ];

  // Lógica de filtrado por categoría
  const filtered = id ? productos.filter(p => p.category === id) : productos;

  return (
    <div style={{ padding: '20px' }}>
      {/* Título con animación de entrada */}
      <div className="sync-entry" style={{ 
        borderLeft: '4px solid var(--eva-01-green)', 
        paddingLeft: '20px', 
        marginBottom: '40px' 
      }}>
        <h2 style={{ 
          color: 'var(--eva-01-green)', 
          letterSpacing: '5px', 
          margin: 0,
          fontSize: '1.8rem',
          textTransform: 'uppercase'
        }}>
          {greeting}
        </h2>
        <span style={{ color: 'var(--eva-01-violet)', fontSize: '0.8rem', fontFamily: 'Share Tech Mono' }}>
          LOCAL_TIME: {new Date().toLocaleTimeString()} // STATUS: SYNC_OK
        </span>
      </div>

      {/* Grid de Productos */}
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '30px', 
        justifyContent: 'center' 
      }}>
        {filtered.map((prod, index) => (
          <Link 
            to={`/item/${prod.id}`} 
            key={prod.id} 
            className="sync-entry"
            style={{ 
              textDecoration: 'none', 
              animationDelay: `${index * 0.15}s` // Efecto cascada de aparición
            }}
          >
            <div className="tactical-card" style={{ 
              width: '260px', 
              padding: '25px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Barra de carga decorativa superior */}
              <div className="loading-line"></div>
              
              <div style={{ marginBottom: '15px' }}>
                <span style={{ 
                  fontSize: '0.6rem', 
                  color: 'var(--eva-01-violet)', 
                  letterSpacing: '1px' 
                }}>
                  DATA_SECTOR_0{prod.id}
                </span>
                <h3 style={{ 
                  margin: '5px 0', 
                  fontSize: '1.4rem', 
                  color: '#fff',
                  fontFamily: 'Rajdhani'
                }}>
                  {prod.name}
                </h3>
              </div>

              <div style={{ 
                borderTop: '1px solid rgba(112, 0, 255, 0.2)', 
                paddingTop: '15px',
                marginTop: '15px',
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center' 
              }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>VALOR:</span>
                  <span style={{ fontWeight: 'bold', fontSize: '1.3rem', color: 'var(--eva-01-green)' }}>
                    ${prod.price}
                  </span>
                </div>
                
                <div className="nerv-btn" style={{ 
                  padding: '5px 10px', 
                  fontSize: '0.7rem',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  VIEW_DATA
                </div>
              </div>

              {/* Marca de agua táctica en la esquina */}
              <div style={{ 
                position: 'absolute', 
                bottom: '-10px', 
                right: '5px', 
                fontSize: '2rem', 
                opacity: 0.05, 
                color: 'var(--eva-01-green)',
                fontWeight: 'bold',
                pointerEvents: 'none'
              }}>
                01
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Si no hay productos en la categoría */}
      {filtered.length === 0 && (
        <div className="sync-entry" style={{ textAlign: 'center', marginTop: '100px', color: 'var(--eva-01-violet)' }}>
          <h3 style={{ letterSpacing: '3px' }}>[ ! ] ERROR: DATA_PURGED_FROM_MEMORY</h3>
          <Link to="/" className="nerv-btn" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>
            RETURN_TO_CORE
          </Link>
        </div>
      )}
    </div>
  );
};

export default ItemListContainer;