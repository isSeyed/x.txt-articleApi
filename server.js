const app = require("./app");
const mongoose = require("mongoose");
require("dotenv").config();

const port = process.env.PORT;
const uri = process.env.MONGO_URI;

(async () => {
  mongoose.connect(uri);
  console.log("db connect");
})();

app.listen(port, () => {
  console.log("server run");
});
