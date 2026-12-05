const userModel = require("./../model/user");

exports.isadmin = async (req, res, next) => {
  try {
    const user = await userModel.findOne({ _id: req.userId });

    if (user.role !== "admin") {
      return res.status(403).json({ msg: "you are not admin" });
    }

    next();
  } catch (err) {
    return res.status(400).json({ msg: "you dont have access bby" });
  }
};
