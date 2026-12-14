const express = require('express');
const validate = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const { authenticate } = require('../middlewares/auth');
const { createGroupSchema, updateGroupSchema } = require('../validations/group.validation');
const groupController = require('../controllers/group.controller');
const memberRoutes = require('./member.routes');

const router = express.Router();

router.use(authenticate); // setiap user hanya mengelola grup miliknya

router.get('/', groupController.list);
router.get('/:id', validateId, groupController.detail);
router.post('/', validate(createGroupSchema), groupController.create);
router.put('/:id', validateId, validate(updateGroupSchema), groupController.update);
router.delete('/:id', validateId, groupController.remove);
router.post('/:id/new-period', validateId, groupController.newPeriod);

// Anggota berada di bawah grup: /groups/:groupId/members
router.use('/:groupId/members', validateId, memberRoutes);

module.exports = router;