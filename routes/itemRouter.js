import { Router } from "express";
import {
  getAllItem,
  createItem,
  putItemInDb,
  getItemDetail,
  getItemByCategory,
} from "../controller/itemController.js";

const ItemRouter = Router();

ItemRouter.get("/{all}/", getAllItem);

ItemRouter.get("/create/", createItem);

ItemRouter.post("/create/", putItemInDb);

ItemRouter.get("/:item_id/{details}", getItemDetail);

ItemRouter.get("/category/:category_id", getItemByCategory);

export default ItemRouter;
