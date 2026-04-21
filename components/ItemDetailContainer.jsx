import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ItemDetailContainer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Simulación de búsqueda en base de datos extendida
    const db = [
      { id: 1, name: "MAGI_CLOUD_OS", price: 450, description: "Sistema operativo central para gestión de datos tácticos." },
      { id: 2, name: "NEURAL_LINK_V2", price: 890, description: "Enlace neuronal de segunda generación con baja latencia." },
      { id: 3, name: "LCL_INTERFACE", price: 120, description: "Fluido purificado para optimizar la tasa de sincronización." },
      { id: 4, name: "S2_ENGINE_DRIVE", price: 5500, description: "Fuente de energía infinita basada en el motor S2." },
      { id: 5, name: "ENTRY_PLUG_SOFT", price: 300, description: "Software de control de eyección y soporte vital." },
      { id: 6, name: "AT_FIELD_GEN", price: 1200, description: "Generador de campos de terror absoluto portátiles." },
    ];
    
    const found = db.find(p => p.id === parseInt(id));
    setProduct(found);
  }, [id]);

  const handleTransfer = () => {
    if (product) {
      addToCart(product, 1);
      // Redirección táctica al carrito
      navigate('/cart');
    }
  };

  if (!product) return <div className="sync-entry" style={{color: 'var(--eva-01-green)'}}>ANALIZING_ID...</div>;

  return (
    <div className="sync-entry" style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      
      <div style={{ marginBottom: '40px', borderLeft: '4px solid var(--eva-01-green)', paddingLeft: '20px' }}>
        <span style={{ color: 'var(--eva-01-violet)', fontSize: '0.8rem' }}>REGISTRY_ID: #000{product.id}</span>
        <h2 style={{ fontSize: '3rem', margin: 0, color: '#fff', textTransform: 'uppercase' }}>{product.name}</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        
        <div className="image-frame" style={{ height: '400px', background: 'rgba(255,255,255,0.05)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '10px', left: '10px', color: 'var(--eva-01-green)', fontSize: '0.7rem' }}>
            [ VISUAL_LINK_ESTABLISHED ]
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--eva-01-violet)', fontSize: '2rem' }}>
             UNIT_01 // IMG
          </div>
        </div>

        <div className="data-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="tactical-card" style={{ padding: '20px' }}>
            <h4 style={{ color: 'var(--eva-01-green)', marginTop: 0 }}>DATA_REPORT:</h4>
            <p style={{ lineHeight: '1.6', color: 'rgba(255,255,255,0.8)', fontFamily: 'Share Tech Mono' }}>
              {product.description}
            </p>
          </div>

          <div className="tactical-card" style={{ padding: '20px' }}>
            <div className="loading-line"></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--eva-01-green)' }}>
                ${product.price}
              </span>
              <button onClick={handleTransfer} className="nerv-btn">
                INITIALIZE_TRANSFER
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailContainer;