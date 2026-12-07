import express from "express";

import path from "node:path";
import "dotenv/config";

import { fileURLToPath } from "node:url";
import homeRouter from "./routes/homeRouter.js";
import categoryRouter from "./routes/categoryRouter.js";
import ItemRouter from "./routes/itemRouter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let app = express();

// app.js
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// static content
// app.js
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 8000;

app.use("/categories", categoryRouter);
app.use("/item{s}", ItemRouter);
app.use("/", homeRouter);

app.get("/{*splat}", (req, res) => {
  res.send(
    "/{*splat} is a great way to catch all otherwise unmatched paths, e.g. for custom 404 error handling.",
  );
});

app.listen(PORT, (error) => {
  if (error) {
    console.log("Error occured");
  } else {
    console.log(`The app is running on port ${PORT}`);
  }
});
