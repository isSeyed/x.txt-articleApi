const validator = require("fastest-validator");

const v = new validator();

const pattern = {
  name: { type: "string", min: 4, max: 8 },
  username: { type: "string", min: 4, max: 8 },
  email: { type: "email" },
  phone: { type: "string", pattern: /^09\d{9}$/ },
  password: { type: "string", min: 4, max: 8 },
  confirmPassword: { type: "equal", field: "password" },
  $$strict: true,
};

const check = v.compile(pattern);

module.exports = check;
