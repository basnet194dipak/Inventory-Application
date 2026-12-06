import { Router } from "express";

const categoryRouter = Router();

categoryRouter.get("/", () => {
  // return all the available category
});
categoryRouter.post("/category_name");

export default categoryRouter;
