import {
  createCategories,
  getAllCategories,
  getCategorydetail,
} from "../db/categories.js";

async function getAllCategory(req, res) {
  const all_category = await getAllCategories();
  console.log(all_category);
  res.render("category_list", { message: all_category });
}

async function createCategory(req, res) {
  res.render("create_category", { message: "create new category" });
}

async function putCategory_in_db(req, res) {
  console.log("We reached here");
  const { category_name } = req.body;
  // create a new category and upload it in database
  console.log("We reached here too");
  createCategories(category_name);

  console.log("We reached here again");
  res.redirect("/categories/all");
}

async function getSpecificCategory(req, res) {
  const { category_id } = req.params;
  const category_Detail = getCategorydetail(Number(category_id));
  console.log(category_Detail);
  res.render("category_detail", { message: category_Detail });
}

export {
  getAllCategory,
  createCategory,
  putCategory_in_db,
  getSpecificCategory,
};
