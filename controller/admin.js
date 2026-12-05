const userModel = require("./../model/user");
const articleModel = require("./../model/article");
const transporter = require("./../util/nodeMailer");

exports.showUserWaitList = async (req, res) => {
  try {
    const users = await userModel.find({ status: 0 }).select("-password");
    return res.json({ users });
  } catch (error) {
    return res.json({ msg: error.message });
  }
};

exports.acceptUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await userModel.findOne({ _id: userId });
    if (!user) {
      return res.status(404).json({ msg: "user not found" });
    }
    const acceptedUser = await userModel.findByIdAndUpdate(
      userId,
      { status: 1 },
      { new: true },
    );

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: acceptedUser.email,
      subject: "account accepted",
      text: "now you can write",
    });

    return res.status(200).json({ msg: "ok" });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

exports.showArticleWaitList = async (req, res) => {
  const articles = await articleModel.find({ status: "wait" });
  return res.status(200).json({ articles });
};

exports.acceptArticle = async (req, res) => {
  try {
    const articleId = req.params.id;

    const articles = await articleModel.findOneAndUpdate(
      { _id: articleId },
      { status: "accept", publishedAt: new Date() },
      { new: true },
    );

    if (!articles) {
      return res
        .status(404)
        .json({ msg: "article not found or not in wait list" });
    }
    return res.status(200).json({ articles });
  } catch (error) {
    return res.status(500).json({ err: error.message });
  }
};
