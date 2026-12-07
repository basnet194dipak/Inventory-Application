async function getAllItems(req, res) {
  res.render("item_list", { message: "THIs is itemlist" });
}

async function createItems(req, res) {
  res.render("create_item", { message: "We will create items here" });
}

async function putItemInDb(params) {}

async function getItemDetail(req, res) {}

async function getItemByCategory(req, res) {}

export {
  getAllItems,
  createItems,
  putItemInDb,
  getItemDetail,
  getItemByCategory,
};
