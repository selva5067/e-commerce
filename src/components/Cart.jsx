import React from 'react'
import { ListGroup, Button } from 'react-bootstrap'

const Cart = ({ cartItems, removeFromCart }) => (
  <div>
    <h2>Shopping Cart</h2>
    {cartItems.length === 0 ? (
      <p>Your cart is empty</p>
    ) : (
      <ListGroup>
        {cartItems.map((item, index) => (
          <ListGroup.Item key={index}>
            {item.name} - ${item.price}
            <Button
              variant="danger"
              size="sm"
              className="float-end"
              onClick={() => removeFromCart(item)}
            >
              Remove
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    )}
  </div>
)

export default Cart
