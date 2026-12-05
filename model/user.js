const mongoose = require("mongoose");

const schema = mongoose.Schema(
  {
    name: { type: String, require: true },
    username: { type: String, require: true },
    email: { type: String, require: true },
    phone: { type: Number, require: true },
    password: { type: String, require: true },
    role: {
      type: String,
      enum: ["admin", "author"],
      default: "author",
    },
    status: {
      type: Number,
      required: true,
      enum: [0, 1],
      default: 0,
    },
  },
  { timestamps: true },
);

const model = mongoose.model("User", schema);

module.exports = model;
