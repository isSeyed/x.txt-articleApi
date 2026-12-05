const jwt = require("jsonwebtoken");

exports.islogin = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(404).json({ msg: "you are not login" });
    }
    const userId = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = userId.id;
    next();
  } catch (error) {
    return res.status(401).json({ msg: "invalid token" });
  }
};
