const Product = require("../models/product");

const getAllProducts = async (req, res) => {
  const { company, name, featured, sort, select } = req.query;
  const queryObj = {};

  if (company) {
    queryObj.company = company;
  }
  if (featured) {
    queryObj.featured = featured;
  }
  if (name) {
    // queryObj.name = name;
    queryObj.name = { $regex: name, $options: "i" };
  }
  // console.log(queryObj);

  let apiData = Product.find(queryObj);
  // console.log(apiData);

  if (sort) {
    let sortFix = sort.replace(",", " ");
    apiData = apiData.sort(sortFix);
  }
  if (select) {
    // let selectFix = select.replace(",", " ");
    let selectFix = select.split(",").join(" ");
    apiData = apiData.select(selectFix);
  }
  // pagination
  let page = Number(req.query.page) || 1;
  let limit = Number(req.query.limit) || 3;

  let skip = (page - 1) * limit;
  apiData = apiData.skip(skip).limit(limit);

  const myProducts = await apiData;
  // const myProducts = await Product.find(queryObj);

  // const myProducts = await Product.find(req.query);
  // res.status(200).json({ msg: " Geting all Products" });
  res.status(200).json({ myProducts, nbHits: myProducts.length });
};

const getAllProductsTesting = async (req, res) => {
  const myProducts = await Product.find(req.query);
  // console.log(req.query);

  res.status(200).json({ myProducts });
};

module.exports = { getAllProducts, getAllProductsTesting };
