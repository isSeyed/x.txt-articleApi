const express = require("express");

const controller = require("./../controller/category");

const { islogin } = require("./../middleware/islogin");
const { isadmin } = require("./../middleware/isadmin");

const router = express.Router();

router.route("/").post(islogin, isadmin, controller.create);



module.exports = router;
