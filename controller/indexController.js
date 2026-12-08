import { getCategoriesOverview } from "../db/categories.js";
import { getAllItemOverview } from "../db/items.js";

async function indexController(req, res) {
  const category_overview = await getCategoriesOverview();
  const item_Overview = await getAllItemOverview();
  res.render("home", { category_overview, item_Overview });
}
export default indexController;
