const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const { swaggerSpec, swaggerUiOptions } = require("./swagger/swagger");

const authRouter = require("./routes/auth");
const adminRouter = require("./routes/admin");
const articleRouter = require("./routes/article");
const categoryRouter = require("./routes/category");
const tagRouter = require("./routes/tag");
const userRouter = require("./routes/user");

const app = express();

app.use(cookieParser());
app.use(bodyParser.json());
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, swaggerUiOptions),
);

app.use("/auth", authRouter);
app.use("/admin", adminRouter);
app.use("/article", articleRouter);
app.use("/category", categoryRouter);
app.use("/tag", tagRouter);
app.use("/user", userRouter);

module.exports = app;
