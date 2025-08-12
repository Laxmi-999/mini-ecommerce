// Cart.jsx
import { removeFromCart } from '@/Redux/slices/productSlice';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

const Cart = () => {
  // Correctly access the cart items from the 'cart' slice
  const { cartItems } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  const handleRemoveFromCart = (productId) => {
    dispatch(removeFromCart(productId));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '15px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <img
                src={item.images[0]}
                alt={item.title}
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <div style={{ flex: 1 }}>
                <h2 style={{ margin: '0 0 5px 0' }}>{item.title}</h2>
                <p style={{ margin: '0', fontWeight: 'bold', color: '#007BFF' }}>${item.price}</p>
              </div>
              <button
                onClick={() => handleRemoveFromCart(item.id)}
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;