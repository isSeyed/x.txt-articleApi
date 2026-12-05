const express = require("express");

const controller = require("./../controller/admin");

const { islogin } = require("../middleware/islogin");
const { isadmin } = require("../middleware/isadmin");

const router = express.Router();

//user
router.get("/userwaitlist", islogin, isadmin, controller.showUserWaitList);
router.post("/acceptuser/:id", islogin, isadmin, controller.acceptUser);

//article
router.get("/articlewaitlist", islogin, isadmin, controller.showArticleWaitList);
router.post("/acceptarticle/:id", islogin, isadmin, controller.acceptArticle);

module.exports = router;
