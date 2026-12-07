async function indexController(req, res) {
  res.render("home", { message: "Hello This is home" });
}
export default indexController;
