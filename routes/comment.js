const express = require("express");

const controller = require("./../controller/comment");
const { islogin } = require("./../middleware/islogin");
const { isAuthor } = require("./../middleware/isAuthor");

const router = express.Router();

router.route("/").post(islogin, isAuthor, controller.create);

module.exports = router;
