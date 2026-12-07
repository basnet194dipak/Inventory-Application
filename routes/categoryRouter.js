import { Router } from "express";
import {
  getAllCategory,
  createCategory,
  putCategory_in_db,
  getSpecificCategory,
} from "../controller/categoryController.js";

const categoryRouter = Router();

categoryRouter.get("/:category_id/{details}", getSpecificCategory);

categoryRouter.get("/create", createCategory);

categoryRouter.post("/create", putCategory_in_db);

categoryRouter.get("/{all}", getAllCategory);

export default categoryRouter;
