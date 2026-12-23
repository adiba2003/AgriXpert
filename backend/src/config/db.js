import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const buildMongoUri = (baseUri, dbName) => {
  if (!baseUri) {
    throw new Error("MONGO_URI is missing in backend/.env");
  }
  const cleanBase = baseUri.trim().replace(/\/+$/, "");
  if (!dbName) return cleanBase;
  const queryIndex = cleanBase.indexOf("?");
  if (queryIndex !== -1) {
    const prefix = cleanBase.slice(0, queryIndex).replace(/\/+$/, "");
    const query = cleanBase.slice(queryIndex);
    return `${prefix}/${dbName}${query}`;
  }
  return `${cleanBase}/${dbName}`;
};

const mongoUri = process.env.MONGO_URI;

export const userDB = mongoose.createConnection(
  buildMongoUri(mongoUri, process.env.USER_DB || "users_db")
);

export const products_db = mongoose.createConnection(
  buildMongoUri(mongoUri, process.env.PRODUCTS_DB || "products_db")
);

export const orders_db = mongoose.createConnection(
  buildMongoUri(mongoUri, process.env.ORDERS_DB || "orders_db")
);

userDB.on("connected", () => console.log("✅ userDB Connected"));
products_db.on("connected", () => console.log("✅ productsDB Connected"));
orders_db.on("connected", () => console.log("✅ ordersDB Connected"));

userDB.on("error", (err) => console.error("❌ userDB Error:", err.message));
products_db.on("error", (err) => console.error("❌ productsDB Error:", err.message));
orders_db.on("error", (err) => console.error("❌ ordersDB Error:", err.message));
