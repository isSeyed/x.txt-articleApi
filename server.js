//دهنتو گاییدم رفیق

require("dotenv").config();
const app = require("./app");
const mongoose = require("mongoose");

const port = process.env.PORT;
const uri = process.env.MONGO_URI;

(async () => {
  try {
    await mongoose.connect(uri);
    console.log("db connect");
  } catch (err) {
    console.log(err.message);
  }
})();

app.listen(port, () => {
  console.log("server run");
});
