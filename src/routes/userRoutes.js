const express = require("express");
const userControllers = require("../controllers/userControllers");
const router = express.Router();


router.get('/users', userControllers.getAll);
router.post('/users', userControllers.createUser);
router.delete('/users/:id', userControllers.delete);

module.exports = router;
