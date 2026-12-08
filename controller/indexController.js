import { getCategoriesOverview } from "../db/categories.js";
import { getAllItemOverview } from "../db/items.js";

async function indexController(req, res) {
  const category_overview = await getCategoriesOverview();
  const item_Overview = await getAllItemOverview();

  console.log("category_overview", category_overview);
  console.log("item_overview", item_Overview);
  res.render("home", { category_overview, item_Overview });
}
export default indexController;
