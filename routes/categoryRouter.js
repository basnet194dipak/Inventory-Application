import { Router } from "express";
import {
  getAllCategory,
  createCategory,
} from "../controller/categoryController.js";

const categoryRouter = Router();

categoryRouter.get("/{all}", getAllCategory);

categoryRouter.get("/create", createCategory);

categoryRouter.post("/create", (req, res) => {
  res.send("Create a category");
});

categoryRouter.get("/:category_id/{details}", (req, res) => {});

export default categoryRouter;
