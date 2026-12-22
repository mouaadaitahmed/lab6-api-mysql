const express = require('express');
const productController = require('../controllers/product.controller');
const {
  validateProductCreate,
  validateProductUpdate,
  validateProductWithCategory
} = require('../middlewares/validate');

const router = express.Router();

router.get('/', productController.getAllProducts);
router.post('/with-category', validateProductWithCategory, productController.createProductWithCategory);
router.get('/:id', productController.getProductById);
router.post('/', validateProductCreate, productController.createProduct);
router.put('/:id', validateProductUpdate, productController.updateProduct);
router.patch('/:id', validateProductUpdate, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
