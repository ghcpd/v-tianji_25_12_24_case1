import React, { useState } from 'react'
import { calculateTotal } from '../utils/helpers'
import './ProductList.css'

const products = [
  { id: 1, name: 'Product A', price: 10.99, stock: 5 },
  { id: 2, name: 'Product B', price: 15.50, stock: 3 },
  { id: 3, name: 'Product C', price: 8.75, stock: 10 },
]

function ProductList() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    ))
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const total = calculateTotal(cart)

  return (
    <div className="product-list">
      <div className="products">
        {products.map(product => (
          <div key={product.id} className="product-item">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <p>Stock: {product.stock}</p>
            <button onClick={() => addToCart(product)} disabled={product.stock === 0}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      
      <div className="cart">
        {cart.length === 0 ? (
          <p>Empty</p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <span>{item.name} x{item.quantity}</span>
                <div>
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <strong>Total: ${total.toFixed(2)}</strong>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ProductList

