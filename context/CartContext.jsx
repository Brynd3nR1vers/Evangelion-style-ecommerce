import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // 1. Agregar productos o incrementar cantidad
    const addToCart = (product) => {
        setCart((prev) => {
            const exists = prev.find(item => item.id === product.id);
            
            if (exists) {
                return prev.map(item => 
                    item.id === product.id 
                    ? { ...item, quantity: item.quantity + product.quantity } 
                    : item
                );
            }
            return [...prev, { ...product }];
        });
    };

    // 2. Eliminar un producto específico del manifiesto
    const removeItem = (id) => {
        const updatedCart = cart.filter(item => item.id !== id);
        setCart(updatedCart);
    };

    // 3. Vaciar todo el sistema (Reset total)
    const clearCart = () => {
        setCart([]);
    };

    // 4. Cálculos globales para el HUD y el Carrito
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{ 
            cart, 
            addToCart, 
            removeItem, 
            clearCart, 
            totalItems, 
            totalPrice 
        }}>
            {children}
        </CartContext.Provider>
    );
};