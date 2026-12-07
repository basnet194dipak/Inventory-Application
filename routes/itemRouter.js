import { Router } from "express";

const ItemRouter = Router();

ItemRouter.get("/{all}/", (req, res) => {
  res.send("Returns al the available items");
});

ItemRouter.get("/:category_id/", (req, res) => {
  // returns all the items of that particular category
  const { category_id } = req.params;
  res.send(category_id);
});

ItemRouter.get("/create/", (req, res) => {
  res.send("Renders a fourm");
  // render a create item forum
});

ItemRouter.post("/create/", (req, res) => {
  res.send("Create a fourm to create a item");
});

ItemRouter.get("/:item_id/{details}", (req, res) => {
  const { item_id } = req.params;
  res.send(item_id);

  // returns all the available details of that particular item
});

export default ItemRouter;
