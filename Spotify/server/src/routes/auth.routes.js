const express = require("express");
const authController = require("../controller/auth.controller");
const { authUser } = require("../middlewares/auth.middleware");


const router = express.Router();

router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/logout', authController.logout);
router.get('/me', authUser, authController.getCurrentUser);

module.exports = router;