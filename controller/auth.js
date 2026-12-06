const userModel = require("../model/user");
const articleModel = require("../model/article");
const banModel = require("./../model/ban-user");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerValidator = require("./../validator/register");
const loginValidator = require("./../validator/login");

exports.register = async (req, res) => {
  try {
    const bodyValidator = registerValidator(req.body);

    if (bodyValidator !== true) {
      return res.status(422).json({ bodyValidator });
    }

    const { name, email, username, password, phone } = req.body;

    const isBan = await banModel.findOne({ email });

    if (isBan.length) {
      return res.status(403).json({ msg: "u are ban" });
    }

    const userExist = await userModel.findOne({
      $or: [{ email }, { username }, { phone }],
    });

    if (userExist) {
      return res.status(402).json({ msg: "user exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const usersCount = await userModel.countDocuments();
    const role = usersCount > 0 ? "author" : "admin";

    const user = await userModel.create({
      name,
      email,
      username,
      password: hashedPassword,
      phone,
      role,
      status: role == "admin" ? 1 : 0,
    });

    const userObject = user.toObject();
    Reflect.deleteProperty(userObject, "password");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "2 day",
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 2 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({ user: userObject, token });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ err: error.message });
  }
};

exports.login = async (req, res) => {
  const bodyValidator = loginValidator(req.body);

  if (bodyValidator !== true) {
    return res.status(422).json({ bodyValidator });
  }

  const { email, password } = req.body;

  const isBan = await banModel.findOne({ email });

  if (isBan) {
    return res.status(403).json({ msg: "u are ban" });
  }

  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(404).json({ msg: "user not exist try to sign up" });
  }

  const isCorrectPassword = await bcrypt.compare(password, user.password);

  if (!isCorrectPassword) {
    return res.status(402).json({ msg: "password incorrect" });
  }

  const userObject = user.toObject();
  Reflect.deleteProperty(userObject, "password");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "2 day",
  });

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 2 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({ user: userObject, token });
};

exports.getMe = async (req, res) => {
  const user = await userModel.findById(req.userId);
  const usersArticle = await articleModel.find({ author: req.userId });

  if (!user) {
    return res.json({ msg: "user not found" });
  }

  const userObj = user.toObject();
  Reflect.deleteProperty(userObj, "password");

  res.status(200).json({ user: userObj, usersArticle });
};
