const express = require("express");
const controller = require("../controller/auth");

const router = express.Router();

const { islogin } = require("./../middleware/islogin");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/me", islogin, controller.getMe);

module.exports = router;
