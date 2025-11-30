const router = require('express').Router();
const guard = require('../middleware/auth');
const ctrl = require('../controllers/employee.controller');
const validate = require('../middleware/validate');
const { createRules, updateRules, deleteRules } = require('../validators/employee.validators');
const upload = require('../middleware/upload');

router.get('/employees', guard, ctrl.list);


router.get('/employees/search', guard, ctrl.search);

router.post(
    '/employees',
    guard,
    upload.single('profile_image'),
    createRules,
    validate,
    ctrl.create
);

// This route must come AFTER /employees/search
router.get('/employees/:eid', guard, ctrl.getOne);

router.put(
    '/employees/:eid',
    guard,
    upload.single('profile_image'),
    updateRules,
    validate,
    ctrl.update
);

router.delete('/employees/:eid', guard, deleteRules, validate, ctrl.remove);

module.exports = router;