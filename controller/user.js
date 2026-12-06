const banModel = require("./../model/ban-user");
const userModel = require("./../model/user");

exports.ban = async (req, res) => {
  try {
    const user = await userModel.findOne({ _id: req.params.id }).lean();

    if (!user) {
      return res.json({ msg: "user Not Found" });
    }

    const baned = await banModel.create({ email: user.email });

    return res.json({ msg: "baned ok" });
  } catch (err) {
    return res.stats(500).json({ msg: err.message });
  }
};
