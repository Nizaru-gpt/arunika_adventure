import { useState, useEffect } from 'react';

export const useCart = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const calculateTotal = () => {
      const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);
      setTotal(totalAmount);
    };

    calculateTotal();
  }, [cart]);

  const addToCart = (product, type, days = 1) => {
    const cartItem = {
      ...product,
      cartType: type,
      days: type === 'rent' ? days : 1,
      totalPrice: type === 'rent' ? product.rentPrice * days : product.price,
      id: `${product.id}-${type}-${Date.now()}`
    };
    setCart(prevCart => [...prevCart, cartItem]);
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === itemId 
          ? { 
              ...item, 
              days: newQuantity,
              totalPrice: item.cartType === 'rent' 
                ? item.rentPrice * newQuantity 
                : item.price
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getItemCount = () => {
    return cart.length;
  };

  return {
    cart,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemCount
  };
};