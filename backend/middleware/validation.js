const { body, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const productValidation = [
  body('name').notEmpty().withMessage('Product name is required'),
  body('category').isIn(['Milk', 'Ghee', 'Curd', 'Paneer', 'Butter']).withMessage('Invalid category'),
  body('price').isNumeric().withMessage('Price must be a number').custom(value => value > 0),
  body('unit').isIn(['Liter', 'Kg', '500ml', '250gm']).withMessage('Invalid unit'),
  body('stock').isNumeric().withMessage('Stock must be a number').custom(value => value >= 0),
];

const orderValidation = [
  body('products').isArray().withMessage('Products must be an array'),
  body('products.*.product').notEmpty().withMessage('Product ID is required'),
  body('products.*.quantity').isNumeric().withMessage('Quantity must be a number').custom(value => value > 0),
  body('deliveryAddress').notEmpty().withMessage('Delivery address is required'),
  body('deliveryDate').isISO8601().withMessage('Valid delivery date is required'),
  body('paymentMethod').isIn(['Cash', 'Online']).withMessage('Invalid payment method'),
];

module.exports = { validate, productValidation, orderValidation };
