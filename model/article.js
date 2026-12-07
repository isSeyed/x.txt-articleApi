const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    body: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
    },
    status: {
      type: String,
      required: true,
      enum: ["reject", "accept", "draft", "wait"],
      default: "wait",
    },
    timing: {
      type: Number,
    },
    author: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: mongoose.Types.ObjectId,
      ref: "Category",
    },
    tag: [
      {
        type: mongoose.Types.ObjectId,
        ref: "Tag",
      },
    ],
    publishedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

mongoose.Virtual("comments", {
  ref: "Comment",
  localField: "_id",
  foreignField: "article",
});

const model = mongoose.model("Article", schema);

module.exports = model;
