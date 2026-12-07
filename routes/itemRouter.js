import { Router } from "express";
import {
  getAllItems,
  createItems,
  putItemInDb,
  getItemDetail,
  getItemByCategory,
} from "../controller/itemController.js";

const ItemRouter = Router();

ItemRouter.get("/{all}/", getAllItems);

ItemRouter.get("/create/", createItems);

ItemRouter.post("/create/", putItemInDb);

ItemRouter.get("/:item_id/{details}", getItemDetail);

ItemRouter.get("/category/:category_id", getItemByCategory);

export default ItemRouter;
