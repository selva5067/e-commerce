import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

const SignupForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState({})

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const validatePassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    let fieldErrors = {}
    let fieldSuccess = {}

    if (name === 'username') {
      if (!value.trim()) fieldErrors.username = 'Username is required'
      else fieldSuccess.username = true
    }
    if (name === 'email') {
      if (!value.trim()) fieldErrors.email = 'Email is required'
      else if (!validateEmail(value)) fieldErrors.email = 'Invalid email format'
      else fieldSuccess.email = true
    }
    if (name === 'password') {
      if (!value.trim()) fieldErrors.password = 'Password is required'
      else if (!validatePassword(value))
        fieldErrors.password =
          'Password must be 8+ chars, include uppercase, lowercase, number, special char'
      else fieldSuccess.password = true
    }
    if (name === 'confirmPassword') {
      if (!value.trim()) fieldErrors.confirmPassword = 'Confirm password required'
      else if (value !== formData.password)
        fieldErrors.confirmPassword = 'Passwords do not match'
      else fieldSuccess.confirmPassword = true
    }

    setErrors({ ...errors, ...fieldErrors })
    setSuccess({ ...success, ...fieldSuccess })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (Object.keys(errors).length === 0 &&
        formData.username &&
        validateEmail(formData.email) &&
        validatePassword(formData.password) &&
        formData.password === formData.confirmPassword) {
      alert('Signup successful!')
      setFormData({ username: '', email: '', password: '', confirmPassword: '' })
      setErrors({})
      setSuccess({})
    }
  }

  return (
    <Form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
      <h2 className="mb-4">Signup</h2>
      <Form.Group className="mb-3">
        <Form.Label>Username</Form.Label>
        <Form.Control
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          isInvalid={!!errors.username}
          isValid={success.username}
        />
        <Form.Control.Feedback type="invalid">{errors.username}</Form.Control.Feedback>
        <Form.Control.Feedback type="valid">Looks good!</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          isInvalid={!!errors.email}
          isValid={success.email}
        />
        <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
        <Form.Control.Feedback type="valid">Valid email!</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          isInvalid={!!errors.password}
          isValid={success.password}
        />
        <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
        <Form.Control.Feedback type="valid">Strong password!</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Confirm Password</Form.Label>
        <Form.Control
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          isInvalid={!!errors.confirmPassword}
          isValid={success.confirmPassword}
        />
        <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
        <Form.Control.Feedback type="valid">Passwords match!</Form.Control.Feedback>
      </Form.Group>
      <Button variant="primary" type="submit" disabled={Object.keys(errors).length > 0}>
        Signup
      </Button>
    </Form>
  )
}

export default SignupForm
