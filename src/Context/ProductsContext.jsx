import React from 'react'
import { useState, useEffect } from 'react';
import { createContext, useContext } from 'react';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('infernoCart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Error al cargar el carrito:', error);
            return [];
        }
    });
    useEffect(() => {
        try {
            localStorage.setItem('infernoCart', JSON.stringify(cart));
        } catch (error) {
            console.error('Error al guardar el carrito:', error);
        }
    }, [cart]);

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);

            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (id, change) => {
        setCart(prevCart => {
            return prevCart.map(item => {
                if (item.id === id) {
                    const newQuantity = item.quantity + change;
                    return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
                }
                return item;
            }).filter(item => item.quantity > 0);
        });
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const clearCart = () => {
        setCart([])
        localStorage.removeItem('infernoCart');
    };

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);
    const TotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);


    return (
        <ProductsContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total, TotalItems }}>
            {children}
        </ProductsContext.Provider>
    );
};

export const useProducts = () => useContext(ProductsContext);