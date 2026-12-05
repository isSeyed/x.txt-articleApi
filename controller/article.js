const articleModel = require("./../model/article");
const categoryModel = require("./../model/category");
const tagModel = require("./../model/tag");

// {
//     "title": "مقاله جدید",
//     "description": "این اولین مقاله سایت هست",
//     "body": "در اولین مقاله میخوایم به این مورد بپردازیم که ...",
//     "slug": "new-article",
//     "timing": 3,
//     "category": "test",
//     "tag": "test"
// }

exports.create = async (req, res) => {
  try {
    const {
      title,
      description,
      body,
      slug,
      timing,
      author,
      category,
      tag,
      isDraft,
    } = req.body;

    if (isDraft !== true) {
      if (!description || !category || !timing || !slug) {
        return res.status(400).json({ msg: "missing fields" });
      }
    }

    if (category) {
      const findCategory = await categoryModel.findOne({ _id: category });

      if (!findCategory) {
        return res.status(404).json({ msg: "catogory not valid" });
      }
    }

    let uniqueTag = [];
    if (tag) {
      if (Array.isArray(tag) && tag.length > 0) {
        uniqueTag = [...new Set(tag)];
        const findTag = await tagModel.find({ _id: { $in: uniqueTag } });

        if (uniqueTag.length != findTag.length) {
          return res.status(400).json({ msg: "tag not valid" });
        }
      }
    }

    const create = await articleModel.create({
      title,
      description,
      body,
      slug,
      timing,
      author: req.userId,
      category,
      tag: uniqueTag,
      status: isDraft === true ? "draft" : "wait",
    });

    return res.status(201).json({
      msg:
        isDraft === true
          ? "draft saved successfully"
          : "article created successfully",
      create,
    });
  } catch (err) {
    console.log(err);

    return res.json({ msg: err.message });
  }
};

exports.edit = async (req, res) => {
  try {
    const articleId = req.params.id;
    const isUserArticle = await articleModel.findOne({
      author: req.userId,
      _id: articleId,
    });
    if (!isUserArticle) {
      return res.status(403).json({ msg: "this is not your article" });
    }
    const {
      title,
      description,
      body,
      slug,
      timing,
      author,
      category,
      tag,
      isDraft,
    } = req.body;

    if (isDraft !== true) {
      if (!description || !category || !timing || !slug) {
        return res.status(400).json({ msg: "missing fields" });
      }
    }

    if (category) {
      const findCategory = await categoryModel.findOne({ _id: category });

      if (!findCategory) {
        return res.status(404).json({ msg: "catogory not valid" });
      }
    }

    let uniqueTag = [];
    if (tag) {
      if (Array.isArray(tag) && tag.length > 0) {
        uniqueTag = [...new Set(tag)];
        const findTag = await tagModel.find({ _id: { $in: uniqueTag } });

        if (uniqueTag.length != findTag.length) {
          return res.status(400).json({ msg: "tag not valid" });
        }
      }
    }

    const update = await articleModel.findByIdAndUpdate(
      articleId,
      {
        title,
        description,
        body,
        slug,
        timing,
        category,
        tag: uniqueTag,
        status: isDraft === true ? "draft" : "wait",
      },
      { new: true },
    );

    return res.status(200).json({ msg: "update ok", update });
  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
};
