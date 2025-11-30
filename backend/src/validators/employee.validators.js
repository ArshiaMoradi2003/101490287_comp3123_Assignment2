const { body, param } = require('express-validator');
const { isValidObjectId } = require('mongoose');

exports.createRules = [
    body('first_name').trim().notEmpty().withMessage('First name is required'),
    body('last_name').trim().notEmpty().withMessage('Last name is required'),
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('position').trim().notEmpty().withMessage('Position is required'),
    body('salary').notEmpty().withMessage('Salary is required').isFloat({ min: 0 }).withMessage('Salary must be a positive number'),
    body('date_of_joining').notEmpty().withMessage('Date of joining is required').isISO8601().toDate().withMessage('Invalid date format'),
    body('department').trim().notEmpty().withMessage('Department is required')
];

exports.updateRules = [
    param('eid').custom(v => {
        if (!isValidObjectId(v)) throw new Error('Invalid employee ID');
        return true;
    }),
    body('first_name').optional().trim().notEmpty().withMessage('First name cannot be empty'),
    body('last_name').optional().trim().notEmpty().withMessage('Last name cannot be empty'),
    body('email').optional().trim().isEmail().withMessage('Valid email is required'),
    body('position').optional().trim().notEmpty().withMessage('Position cannot be empty'),
    body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be a positive number'),
    body('date_of_joining').optional().isISO8601().toDate().withMessage('Invalid date format'),
    body('department').optional().trim().notEmpty().withMessage('Department cannot be empty')
];

exports.deleteRules = [
    param('eid').custom(v => {
        if (!isValidObjectId(v)) throw new Error('Invalid employee ID');
        return true;
    })
];