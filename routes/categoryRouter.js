import { Router } from "express";

const categoryRouter = Router();

categoryRouter.get("/{all}", (req, res) => {
  res.send("All the available category");
  // return all the available category
});

categoryRouter.get("/:category_id/{details}");

categoryRouter.get("/create", (req, res) => {
  // render a forum to create a category
  res.send("Renders a fourm");
});

categoryRouter.post("/create", (req, res) => {
  res.send("Create a category");
});

export default categoryRouter;
