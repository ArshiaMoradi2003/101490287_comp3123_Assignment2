const { body } = require('express-validator');

exports.signupRules = [
    body('username').isString().trim().notEmpty(),
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isString().isLength({ min: 6 })
];

exports.loginRules = [
    body('password').isString().notEmpty(),
    body('email').optional().isEmail(),
    body('username').optional().isString().notEmpty()
];
