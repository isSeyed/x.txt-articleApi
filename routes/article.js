const express = require("express");

const controller = require("./../controller/article");

const { islogin } = require("./../middleware/islogin");
const { isAuthor } = require("./../middleware/isauthor");

const router = express.Router();

router.route("/").post(islogin, isAuthor, controller.create);

router.put("/:id", islogin, isAuthor, controller.edit);

module.exports = router;
