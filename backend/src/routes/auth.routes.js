const router = require('express').Router();
const ctrl = require('../controllers/auth.controller');
const validate = require('../middleware/validate');
const { signupRules, loginRules } = require('../validators/auth.validators');

router.post('/signup', signupRules, validate, ctrl.signup); // 201
router.post('/login',  loginRules,  validate, ctrl.login);  // 200

module.exports = router;
