const validator = require("fastest-validator");

const v = new validator();

const pattern = {
  email: { type: "email" },
  password: { type: "string", min: 4, max: 8 },
};

const check = v.compile(pattern);

module.exports = check;
