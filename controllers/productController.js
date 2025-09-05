import Product from "../models/Products.model.js";

// Create (Admin only)
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res
      .status(201)
      .json({ status: 201, message: "Product Created Successfully", product });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Read (Admin + User)
export const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.status(200).json({
      status: 200,
      message: "Products fetched successfully",
      products,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      where: { id: req.params.id, status: 0 }, // only active products
    });

    if (!product) {
      return res
        .status(404)
        .json({ status: 404, message: "Product not found or deactivated" });
    }

    res.status(200).json({
      status: 200,
      message: "Product fetched successfully",
      product,
    });
  } catch (err) {
    res.status(500).json({ status: 500, message: err.message });
  }
};

// Update (Admin only)
export const updateProduct = async (req, res) => {
  try {
    const [updated] = await Product.update(req.body, {
      where: { id: req.params.id },
    });
    if (!updated)
      return res
        .status(404)
        .json({ status: 404, message: "Product not found" });

    const updatedProduct = await Product.findByPk(req.params.id);
    res.status(200).json({
      status: 200,
      message: "Product updated successfully",
      updatedProduct,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    // Soft delete: set status = 1
    const [updated] = await Product.update(
      { status: 1 },
      { where: { id: req.params.id, status: 0 } } // only active products
    );

    if (!updated) {
      return res.status(404).json({
        status: 404,
        message: "Product not found or already deactivated",
      });
    }
    res
      .status(200)
      .json({ status: 200, message: "Product deactivated successfully" });
  } catch (err) {
    res.status(500).json({ status: 500, message: err.message });
  }
};
