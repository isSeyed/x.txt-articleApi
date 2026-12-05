const categoryModel = require("./../model/category");

exports.create = async (req, res) => {
  try {
    const { name, slug } = req.body;

    await categoryModel.create({
      name,
      slug,
    });

    return res.status(201).json({ msg: "cteate" });
  } catch (error) {
    return res.status(301).json({ msg: error.message });
  }
};
