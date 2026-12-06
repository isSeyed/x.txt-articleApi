const express = require("express");
const controller = require("./../controller/user");
const { islogin } = require("../middleware/islogin");
const { isadmin } = require("../middleware/isadmin");
const router = express.Router();

router.route("/ban/:id").post(islogin, isadmin, controller.ban);

module.exports = router;
