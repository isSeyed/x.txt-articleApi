const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    writer: {
      required: true,
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
    body: {
      type: String,
      required: true,
    },
    isAnswer: {
      type: Number,
      required: true,
      default: 0,
    },
    mainComment: {
      type: mongoose.Types.ObjectId,
      ref: "Comment",
    },
    article: {
      required: true,
      type: mongoose.Types.ObjectId,
      ref: "Article",
    },
    isAccept: {
      required: true,
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const model = mongoose.model("Comment", schema);

module.exports = schema;
