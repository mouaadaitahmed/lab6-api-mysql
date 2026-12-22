const { body, validationResult } = require('express-validator');

function handleValidationErrors(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: result.array().map((error) => ({
        field: error.path,
        message: error.msg
      }))
    });
  }
  return next();
}

const validateProductCreate = [
  body('name')
    .trim()
    .notEmpty().withMessage('Le nom est requis')
    .isLength({ min: 3, max: 150 }).withMessage('Le nom doit contenir entre 3 et 150 caractères'),
  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 1000 }).withMessage('La description ne doit pas dépasser 1000 caractères'),
  body('price')
    .notEmpty().withMessage('Le prix est requis')
    .isFloat({ gt: 0 }).withMessage('Le prix doit être un nombre supérieur à 0')
    .toFloat(),
  body('stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Le stock doit être un entier supérieur ou égal à 0')
    .toInt(),
  body('category_id')
    .optional({ nullable: true })
    .isInt({ min: 1 }).withMessage("L'identifiant de la catégorie doit être un entier positif")
    .toInt(),
  handleValidationErrors
];

const validateProductUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 }).withMessage('Le nom doit contenir entre 3 et 150 caractères'),
  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 1000 }).withMessage('La description ne doit pas dépasser 1000 caractères'),
  body('price')
    .optional()
    .isFloat({ gt: 0 }).withMessage('Le prix doit être un nombre supérieur à 0')
    .toFloat(),
  body('stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Le stock doit être un entier supérieur ou égal à 0')
    .toInt(),
  body('category_id')
    .optional({ nullable: true })
    .isInt({ min: 1 }).withMessage("L'identifiant de la catégorie doit être un entier positif")
    .toInt(),
  handleValidationErrors
];

const validateCategoryCreate = [
  body('name')
    .trim()
    .notEmpty().withMessage('Le nom est requis')
    .isLength({ min: 3, max: 100 }).withMessage('Le nom doit contenir entre 3 et 100 caractères'),
  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 500 }).withMessage('La description ne doit pas dépasser 500 caractères'),
  handleValidationErrors
];

const validateCategoryUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Le nom doit contenir entre 3 et 100 caractères'),
  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 500 }).withMessage('La description ne doit pas dépasser 500 caractères'),
  handleValidationErrors
];

const validateProductWithCategory = [
  body('category.name')
    .trim()
    .notEmpty().withMessage('Le nom de la catégorie est requis')
    .isLength({ min: 3, max: 100 }).withMessage('Le nom de la catégorie doit contenir entre 3 et 100 caractères'),
  body('category.description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 500 }).withMessage('La description de la catégorie ne doit pas dépasser 500 caractères'),
  body('product.name')
    .trim()
    .notEmpty().withMessage('Le nom du produit est requis')
    .isLength({ min: 3, max: 150 }).withMessage('Le nom du produit doit contenir entre 3 et 150 caractères'),
  body('product.description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 1000 }).withMessage('La description du produit ne doit pas dépasser 1000 caractères'),
  body('product.price')
    .notEmpty().withMessage('Le prix du produit est requis')
    .isFloat({ gt: 0 }).withMessage('Le prix du produit doit être un nombre supérieur à 0')
    .toFloat(),
  body('product.stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Le stock du produit doit être un entier supérieur ou égal à 0')
    .toInt(),
  handleValidationErrors
];

module.exports = {
  handleValidationErrors,
  validateProductCreate,
  validateProductUpdate,
  validateCategoryCreate,
  validateCategoryUpdate,
  validateProductWithCategory
};
