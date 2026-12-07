import { Router } from "express";
import { getAllItems, createItems } from "../controller/itemController.js";

const ItemRouter = Router();

ItemRouter.get("/{all}/", getAllItems);

ItemRouter.get("/create/", createItems);

ItemRouter.post("/create/", (req, res) => {
  res.send("Create a fourm to create a item");
});

ItemRouter.get("/:category_id/", (req, res) => {
  // returns all the items of that particular category
  const { category_id } = req.params;
  res.send(category_id);
});

ItemRouter.get("/:item_id/{details}", (req, res) => {
  const { item_id } = req.params;
  res.send(item_id);

  // returns all the available details of that particular item
});

export default ItemRouter;
