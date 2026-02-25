


import React from 'react'
import { Row, Col } from 'react-bootstrap'
import ProductCard from './ProductCard.jsx'

const ProductGrid = ({ products, addToCart }) => (
  <Row>
    {products.map((product, index) => (
      <Col key={index} sm={12} md={6} lg={4}>
        <ProductCard product={product} addToCart={addToCart} />
      </Col>
    ))}
  </Row>
)

export default ProductGrid
