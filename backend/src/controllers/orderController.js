import { AppOrder } from "../models/Order.js";
import CartItem from "../models/CartItem.js";
import Product from "../models/Product.js";

const VALID_STATUSES = [
  "pending",
  "processing",
  "declined",
  "cancelled",
  "completed",
];

// Create a new order
export const createOrder = async (req, res, next) => {
  try {
    const {
      items,
      deliveryLocation,
      clearUserCart = true,
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must contain at least one item.",
      });
    }

    const normalizedItems = items.map((it) => ({
      productId: it.productId ? Number(it.productId) : undefined,
      name: it.name,
      price: Number(it.price || 0),
      quantity: Math.max(1, Number(it.quantity || 1)),
      category: it.category || "General",
      farmer: it.farmer || "",
      farmerId: it.farmerId || "seed",
      location: it.location || "ঢাকা",
      imageName: it.imageName || "rice.png",
    }));

    const totalAmount = normalizedItems.reduce(
      (sum, it) => sum + it.price * it.quantity,
      0
    );

    const orderId = req.body.orderId || Date.now().toString();
    const displayOrderId =
      req.body.displayOrderId ||
      Math.floor(100000 + Math.random() * 900000).toString();

    const buyerId = req.user?.id || req.body.buyerId || "guest";
    const buyerName = req.user?.name || req.body.buyerName || "Guest Buyer";
    const farmerId = normalizedItems[0]?.farmerId || req.body.farmerId || "seed";

    const order = await AppOrder.create({
      orderId,
      displayOrderId,
      items: normalizedItems,
      totalAmount: Number(totalAmount.toFixed(2)),
      buyerId,
      buyerName,
      farmerId,
      deliveryLocation: deliveryLocation || req.user?.location || normalizedItems[0]?.location || "ঢাকা",
      status: "pending",
    });

    // Update product stock & order counts best-effort
    for (const item of normalizedItems) {
      if (item.productId) {
        await Product.updateOne(
          { productId: item.productId },
          {
            $inc: { ordersCount: 1 },
            $max: { available: 0 },
          }
        ).catch(() => {});
      }
    }

    if (clearUserCart) {
      await CartItem.deleteMany({ userId: buyerId }).catch(() => {});
    }

    res.status(201).json({
      success: true,
      message: `Order #${order.displayOrderId} placed successfully`,
      order,
    });
  } catch (err) {
    next(err);
  }
};

// Get all orders with optional filtering
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, buyerId, farmerId } = req.query;
    const filter = {};
    if (status && VALID_STATUSES.includes(status)) filter.status = status;
    if (buyerId) filter.buyerId = buyerId;
    if (farmerId) filter["items.farmerId"] = farmerId;

    const orders = await AppOrder.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      total: orders.length,
      data: orders,
      pending: orders.filter((o) => o.status === "pending"),
      processing: orders.filter((o) => o.status === "processing"),
      completed: orders.filter((o) => o.status === "completed"),
      declined: orders.filter((o) => o.status === "declined"),
      cancelled: orders.filter((o) => o.status === "cancelled"),
    });
  } catch (err) {
    next(err);
  }
};

// Role-aware orders endpoint for logged-in buyer or farmer
export const getMyOrders = async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role === "buyer") {
      filter = { buyerId: req.user.id };
    } else if (req.user.role === "farmer") {
      // Show orders assigned to this farmer plus seeded sample orders so farmers see marketplace activity
      filter = {
        $or: [
          { farmerId: req.user.id },
          { "items.farmerId": req.user.id },
          { "items.farmerId": "seed" },
        ],
      };
    }

    const orders = await AppOrder.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      total: orders.length,
      data: orders,
    });
  } catch (err) {
    next(err);
  }
};

export const getOrdersByStatus = async (req, res, next) => {
  try {
    const status = req.params.status;
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status" });
    }
    const orders = await AppOrder.find({ status }).sort({ createdAt: -1 });
    res.json({ success: true, total: orders.length, data: orders });
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await AppOrder.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }
    res.json({ success: true, order });
  } catch (err) {
    next(err);
  }
};

const transitionStatus = async (req, res, next, targetStatus, message) => {
  try {
    const order = await AppOrder.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }
    order.status = targetStatus;
    await order.save();
    res.json({ success: true, message, order });
  } catch (err) {
    next(err);
  }
};

export const acceptOrder = (req, res, next) =>
  transitionStatus(req, res, next, "processing", "Order moved to processing");

export const completeOrder = (req, res, next) =>
  transitionStatus(req, res, next, "completed", "Order marked as completed");

export const declineOrder = (req, res, next) =>
  transitionStatus(req, res, next, "declined", "Order declined");

export const cancelOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { category } = req.body || {};

    const order = await AppOrder.findOne({ orderId });
    if (!order) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }

    if (order.status === "cancelled") {
      return res.status(400).json({ success: false, error: "Order already cancelled" });
    }

    if (!category) {
      order.status = "cancelled";
      await order.save();
      return res.json({
        success: true,
        message: "Order fully cancelled",
        order,
      });
    }

    const remaining = order.items.filter(
      (item) => (item.category || "General") !== category
    );

    if (remaining.length === order.items.length) {
      return res.status(400).json({
        success: false,
        error: "No items found with that category to cancel",
      });
    }

    if (remaining.length === 0) {
      order.status = "cancelled";
    } else {
      order.items = remaining;
      order.totalAmount = Number(
        remaining.reduce((sum, it) => sum + it.price * (it.quantity || 1), 0).toFixed(2)
      );
    }

    await order.save();
    res.json({
      success: true,
      message:
        remaining.length === 0
          ? "All items removed. Order cancelled."
          : `Items in "${category}" removed from order.`,
      order,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteOrder = async (req, res, next) => {
  try {
    const deleted = await AppOrder.findOneAndDelete({ orderId: req.params.orderId });
    if (!deleted) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }
    res.json({ success: true, message: "Order deleted successfully" });
  } catch (err) {
    next(err);
  }
};
