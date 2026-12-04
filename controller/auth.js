const userModel = require("../model/user");
const registerValidator = require("./../validator/register");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const bodyValidator = registerValidator(req.body);

    if (bodyValidator !== true) {
      return res.status(422).json({ bodyValidator });
    }

    const { name, email, username, password, phone } = req.body;

    const userExist = await userModel.findOne({
      $or: [{ email }, { username }, { phone }],
    });

    if (userExist) {
      return res.status(402).json({ msg: "user exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const usersCount = await userModel.countDocuments();

    const user = await userModel.create({
      name,
      email,
      username,
      password: hashedPassword,
      phone,
      role: usersCount > 0 ? "author" : "admin",
    });
    const userObject = user.toObject();
    Reflect.deleteProperty(userObject, "password");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7 day",
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 2 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({ user: userObject });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ err: error.message });
  }
};
