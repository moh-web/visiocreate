// utils/validation.js
// Joi validation schemas for all API inputs

const Joi = require('joi');

// Register schema
const registerSchema = Joi.object({
  firstName: Joi.string().trim().min(2).max(50).required(),
  lastName:  Joi.string().trim().min(2).max(50).required(),
  email:     Joi.string().email().lowercase().required(),
  password:  Joi.string().min(6).max(100).required(),
});

// Login schema
const loginSchema = Joi.object({
  email:    Joi.string().email().lowercase().required(),
  password: Joi.string().required(),
});

// Review schema
const reviewSchema = Joi.object({
  rating:  Joi.number().min(1).max(5).required(),
  comment: Joi.string().trim().min(5).max(1000).required(),
});

// Order schema
const orderSchema = Joi.object({
  
  items: Joi.array().items(
    Joi.object({
      product:  Joi.string().required(),
      name:     Joi.string(),
      image:    Joi.string().allow(''),
      
      color:    Joi.string().allow(''),
      price:    Joi.number().min(0).required(),
      quantity: Joi.number().min(1).required(),
    })
  ).min(1).required(),
  contactInfo: Joi.object({
    firstName: Joi.string().required(),
    lastName:  Joi.string().required(),
    phone:     Joi.string().allow(''),
    email:     Joi.string().email().required(),
  }).required(),
  shippingAddress: Joi.object({
    street:  Joi.string().required(),
    city:    Joi.string().required(),
    state:   Joi.string().allow(''),
    zipCode: Joi.string().allow(''),
    country: Joi.string().required(),
  }).required(),
  paymentMethod:  Joi.string().valid('Credit Card', 'PayPal').required(),
  shippingMethod: Joi.string().valid('free', 'express', 'pickup').default('free'),
  shippingCost:   Joi.number().min(0).default(0),
  subtotal:       Joi.number().min(0).required(),
  discount:       Joi.number().min(0).default(0),
  couponCode:     Joi.string().allow(''),
  total:          Joi.number().min(0).required(),
});

// Helper: validate and return clean error message
function validate(schema, data) {
  // Joi's validate returns an error object with details array. We map that to a simple comma-separated string of messages.
  const { error, value } = schema.validate(data, { abortEarly: false, stripUnknown: true });
  if (error) {
    // Map Joi error details to a simple string message
    const message = error.details.map(d => d.message).join(', ');
    return { error: message, value: null };
  }
  return { error: null, value };
}

module.exports = { registerSchema, loginSchema, reviewSchema, orderSchema, validate };
