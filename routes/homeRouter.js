import { Router } from "express";
import indexController from "../controller/indexController.js";

const homeRouter = Router();

homeRouter.get("/{home}", indexController);

export default homeRouter;
