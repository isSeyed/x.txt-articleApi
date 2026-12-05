const userModel = require("./../model/user");

exports.isAuthor = async (req, res, next) => {
  try {
    const user = await userModel.findOne({ _id: req.userId });
    if (!user) {
      return res.status(401).json({ msg: "user not found" });
    }

    const canWrite =
      user.role === "admin" || (user.role === "author" && user.status === 1);
    if (!canWrite) {
      return res.status(403).json({ msg: "you are not allowed to write" });
    }
    next();
  } catch (error) {
    return res.status(403).json({ msg: error.message });
  }
};
