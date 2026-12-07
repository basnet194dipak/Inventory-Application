async function getAllCategory(req, res) {
  res.render("category_list", { message: "Category List" });
}

async function createCategory(req, res) {
  res.render("create_category", { message: "create new category" });
}

export { getAllCategory, createCategory };
