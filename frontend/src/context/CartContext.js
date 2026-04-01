// context/CartContext.js - Shopping cart state

import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const saved = localStorage.getItem('vc_cart');
  const [cart, setCart]             = useState(saved ? JSON.parse(saved) : []);
  const [flyoutOpen, setFlyoutOpen] = useState(false);

  // Persist cart to localStorage on every change
  useEffect(function () {
    localStorage.setItem('vc_cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, selectedColor, qty) {
    const colorName = selectedColor?.name || product.colors?.[0]?.name || 'Default';
    const quantity  = qty || 1;
    const key       = product._id + '-' + colorName;

    setCart(function (prev) {
      const existing = prev.find(function (i) { return i.key === key; });
      if (existing) {
        return prev.map(function (i) {
          return i.key === key ? { ...i, quantity: i.quantity + quantity } : i;
        });
      }
      return [...prev, {
        key, _id: product._id, name: product.name,
        price: product.price, image: product.images?.[0] || '',
        color: colorName, quantity,
      }];
    });
    setFlyoutOpen(true);
  }

  function removeFromCart(key) {
    setCart(function (prev) { return prev.filter(function (i) { return i.key !== key; }); });
  }

  function updateQty(key, qty) {
    if (qty < 1) { removeFromCart(key); return; }
    setCart(function (prev) {
      return prev.map(function (i) { return i.key === key ? { ...i, quantity: qty } : i; });
    });
  }

  function clearCart() { setCart([]); }

  // Derived values
  // We calculate the total quantity of items in the cart (cartCount) and the subtotal price (subtotal) by iterating over the cart items. For each item, we add its quantity to cartCount and its price multiplied by quantity to subtotal. These values are then provided in the context for use in components like CartPage and CheckoutPage.
  let cartCount = 0;
  let subtotal  = 0;
  for (let i = 0; i < cart.length; i++) {
    cartCount += cart[i].quantity;
    subtotal  += cart[i].price * cart[i].quantity;
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, subtotal, flyoutOpen, setFlyoutOpen }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() { return useContext(CartContext); }
