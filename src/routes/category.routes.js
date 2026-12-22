const express = require('express');
const categoryController = require('../controllers/category.controller');
const {
  validateCategoryCreate,
  validateCategoryUpdate
} = require('../middlewares/validate');

const router = express.Router();

router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);
router.post('/', validateCategoryCreate, categoryController.createCategory);
router.put('/:id', validateCategoryUpdate, categoryController.updateCategory);
router.patch('/:id', validateCategoryUpdate, categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
