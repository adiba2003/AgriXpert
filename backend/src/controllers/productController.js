import Product from "../models/Product.js";
import CartItem from "../models/CartItem.js";

const getNextProductId = async () => {
  const last = await Product.findOne().sort({ productId: -1 }).select("productId");
  return last ? last.productId + 1 : 1;
};

// ==========================================================
// PUBLIC MARKETPLACE PRODUCTS CRUD (/api/products)
// ==========================================================

export const listProducts = async (req, res, next) => {
  try {
    const { search, category, location, sort, farmerId, status } = req.query;
    const filter = {};

    if (status && ["active", "paused"].includes(status)) {
      filter.status = status;
    } else if (!farmerId) {
      filter.status = "active";
    }

    if (farmerId) filter.farmerId = farmerId;

    if (category && category !== "সব ক্যাটাগরি" && category !== "all") {
      filter.category = category;
    }

    if (location && location !== "সব লোকেশন" && location !== "all") {
      filter.location = location;
    }

    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), "i");
      filter.$or = [
        { name: rx },
        { farmer: rx },
        { category: rx },
        { location: rx },
      ];
    }

    const sortMap = {
      newest: { harvestedDays: 1, createdAt: -1 },
      oldest: { harvestedDays: -1, createdAt: 1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      rating: { rating: -1 },
    };

    const products = await Product.find(filter).sort(
      sortMap[sort] || { createdAt: -1 }
    );

    res.json({
      success: true,
      total: products.length,
      data: products,
    });
  } catch (err) {
    next(err);
  }
};

export const getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({
      $or: [{ farmerId: req.user.id }, { farmer: req.user.name }],
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      total: products.length,
      data: products,
    });
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const idParam = Number(req.params.id);
    const product = Number.isNaN(idParam)
      ? await Product.findById(req.params.id)
      : await Product.findOne({ productId: idParam });

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      category,
      price,
      available,
      location,
      description,
      harvestedDays,
      imageName,
      farmer,
    } = req.body;

    if (!name || !category || price === undefined || available === undefined || !location) {
      return res.status(400).json({
        success: false,
        message: "name, category, price, available, and location are required.",
      });
    }

    const productId = await getNextProductId();
    const product = await Product.create({
      productId,
      name: String(name).trim(),
      category: String(category).trim(),
      price: Number(price),
      available: Number(available),
      quantity: 1,
      location: String(location).trim(),
      description: String(description || "").trim(),
      harvestedDays: Number(harvestedDays ?? 1),
      imageName: imageName || "rice.png",
      farmer: farmer || req.user?.farmName || req.user?.name || "স্থানীয় কৃষক",
      farmerId: req.user?.id || "guest-farmer",
      status: "active",
      rating: 4.5,
      ordersCount: 0,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const idParam = Number(req.params.id);
    const filter = Number.isNaN(idParam)
      ? { _id: req.params.id }
      : { productId: idParam };

    const product = await Product.findOne(filter);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (
      req.user &&
      product.farmerId !== "seed" &&
      product.farmerId !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own products.",
      });
    }

    const allowed = [
      "name",
      "category",
      "price",
      "available",
      "location",
      "description",
      "harvestedDays",
      "imageName",
      "status",
    ];
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        product[key] =
          ["price", "available", "harvestedDays"].includes(key)
            ? Number(req.body[key])
            : req.body[key];
      }
    }

    await product.save();
    res.json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const idParam = Number(req.params.id);
    const filter = Number.isNaN(idParam)
      ? { _id: req.params.id }
      : { productId: idParam };

    const product = await Product.findOne(filter);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (
      req.user &&
      product.farmerId !== "seed" &&
      product.farmerId !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own products.",
      });
    }

    await product.deleteOne();
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// ==========================================================
// LEGACY CART COMPATIBILITY (/api/product/*)
// ==========================================================

const getCartOwnerId = (req) => req.user?.id || req.body?.userId || req.query?.userId || "guest";

export const addToCategoryCollection = async (req, res, next) => {
  try {
    const product = req.body;
    const userId = getCartOwnerId(req);
    const productId = Number(product.productId || Date.now());

    if (!product.name || product.price === undefined) {
      return res.status(400).json({ success: false, error: "Product name and price required" });
    }

    const existing = await CartItem.findOne({ userId, productId });
    if (existing) {
      existing.quantity += Number(product.quantity || 1);
      await existing.save();
      return res.json({
        success: true,
        message: "Cart item quantity updated",
        data: existing,
      });
    }

    const item = await CartItem.create({
      userId,
      productId,
      name: product.name,
      farmer: product.farmer || "",
      farmerId: product.farmerId || "seed",
      price: Number(product.price),
      location: product.location || "",
      category: (product.category || "General").trim(),
      harvestedDays: Number(product.harvestedDays ?? 1),
      available: Number(product.available ?? 100),
      quantity: Number(product.quantity || 1),
      imageName: product.imageName || "rice.png",
    });

    res.status(201).json({
      success: true,
      message: "Product added to cart",
      data: item,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllProducts = async (req, res, next) => {
  try {
    const userId = getCartOwnerId(req);
    const items = await CartItem.find({ userId }).sort({ createdAt: -1 });
    res.json({
      success: true,
      total: items.length,
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const userId = getCartOwnerId(req);
    const productId = Number(req.params.id);
    const removed = await CartItem.findOneAndDelete({ userId, productId });
    if (!removed) {
      return res.status(404).json({ success: false, error: "Product not found in cart" });
    }
    res.json({ success: true, message: "Product removed from cart" });
  } catch (err) {
    next(err);
  }
};

export const updateCartQuantity = async (req, res, next) => {
  try {
    const userId = getCartOwnerId(req);
    const productId = Number(req.params.id);
    const quantity = Number(req.body.quantity);

    if (!quantity || quantity < 1) {
      return res.status(400).json({ success: false, error: "Invalid quantity" });
    }

    const updated = await CartItem.findOneAndUpdate(
      { userId, productId },
      { $set: { quantity } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, error: "Product not found in cart" });
    }

    res.json({
      success: true,
      message: "Quantity updated successfully",
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    const userId = getCartOwnerId(req);
    await CartItem.deleteMany({ userId });
    res.json({ success: true, message: "Cart cleared" });
  } catch (err) {
    next(err);
  }
};
