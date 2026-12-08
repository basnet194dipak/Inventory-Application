import { getAllCategories } from "../db/categories.js";

import { createItems, getAllItems, getItemdetail } from "../db/items.js";

async function getAllItem(req, res) {
  const items = await getAllItems();
  res.render("item_list", { message: items });
}

async function createItem(req, res) {
  const categories = await getAllCategories();
  res.render("create_item", { message: categories });
}

async function putItemInDb(req, res) {
  // receive fourm data and pass it to database
  const { item_name, category_id, price, stock } = req.body;
  const item = {
    category_id: Number(category_id),
    item_name: item_name,
    price: Number(price),
    stock: Number(stock),
  };
  await createItems(item);
  res.redirect("/items/all");
}

async function getItemDetail(req, res) {
  const { item_id } = req.params;
  const item_detail = await getItemdetail(Number(item_id));
  res.render("item_detail", { message: item_detail });
}

async function getItemByCategory(req, res) {}

export {
  getAllItem,
  createItem,
  putItemInDb,
  getItemDetail,
  getItemByCategory,
};
