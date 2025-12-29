// routes/userRoutes.js
const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

// تعريف المسارات
// هذا المسار يطابق /users
router.route('/')
    .get(userController.getAllUsers)
    .post(userController.createUser);

// هذا المسار يطابق /users/:id
router.route('/:id')
    .get(userController.getUserById)
    .put(userController.updateUser)
    .delete(userController.deleteUser);

module.exports = router;