const categoryModel = require("./../model/category");
const tagModel = require("./../model/tag");

exports.create = async (req, res) => {
  try {
    const { name, slug, category } = req.body;

    const categoryExist = await categoryModel.findOne({ _id: category });
    if (!categoryExist) {
      return res.status(404).json({ msg: "category is invalid" });
    }
    await tagModel.create({ name, slug, category });
    return res.status(201).json({ msg: "tag created" });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};
