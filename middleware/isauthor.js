const userModel = require("./../model/user");

exports.isAuthor = async (req, res, next) => {
  try {
    const user = await userModel.findOne({ _id: req.userId });
    if (user.role !== "author") {
      return res.status(403).json({ msg: "you are not author" });
    }
    next();
  } catch (error) {
    return res.status(403).json({ msg: error.message });
  }
};
