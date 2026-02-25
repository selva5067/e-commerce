import React, { useState } from 'react'
import { Container } from 'react-bootstrap'
import NavigationBar from './components/NavigationBar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import Cart from './components/Cart.jsx'
import SignupForm from './components/SignupForm.jsx'

const App = () => {
  const [cartItems, setCartItems] = useState([])

  const products = [
    { name: 'Laptop', price: 999, image: 'https://via.placeholder.com/150' },
    { name: 'Phone', price: 499, image: 'https://via.placeholder.com/150' },
    { name: 'Headphones', price: 199, image: 'https://via.placeholder.com/150' }
  ]

  const addToCart = (product) => {
    setCartItems([...cartItems, product])
  }

  const removeFromCart = (product) => {
    setCartItems(cartItems.filter((item) => item !== product))
  }

  return (
    <>
      <NavigationBar />
      <Container style={{ marginTop: '20px' }}>
        <h1>Products</h1>
        <ProductGrid products={products} addToCart={addToCart} />
        <hr />
        <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
        <hr />
        <SignupForm />
      </Container>
    </>
  )
}

export default App
