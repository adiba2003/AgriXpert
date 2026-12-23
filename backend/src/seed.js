import dotenv from "dotenv";
dotenv.config();

import { userDB, products_db, orders_db } from "./config/db.js";
import Product from "./models/Product.js";
import { SoilGuide, LearningContent, MarketPrice } from "./models/Content.js";
import FarmingTask from "./models/FarmingTask.js";

const seedProducts = [
  { productId: 1, name: "বাসমতি চাল", farmer: "ধানক্ষেত", farmerId: "seed", price: 85, location: "খুলনা", category: "শস্য", description: "তাজা ও সুগন্ধি বাসমতি চাল, সরাসরি কৃষকের জমি থেকে।", rating: 4.8, harvestedDays: 2, available: 500, imageName: "rice.png", status: "active", ordersCount: 25 },
  { productId: 2, name: "গাজর", farmer: "গ্রিন ভ্যালি ফার্মস", farmerId: "seed", price: 45, location: "খুলনা", category: "সবজি", description: "অর্গানিক ও পুষ্টিকর লাল গাজর।", rating: 4.9, harvestedDays: 1, available: 300, imageName: "carrot.png", status: "active", ordersCount: 18 },
  { productId: 3, name: "টমেটো", farmer: "গ্রিন ভ্যালি ফার্মস", farmerId: "seed", price: 60, location: "ঢাকা", category: "সবজি", description: "পাকা, তাজা ও কেমিক্যালমুক্ত দেশি টমেটো।", rating: 4.5, harvestedDays: 5, available: 200, imageName: "tomato.png", status: "active", ordersCount: 18 },
  { productId: 4, name: "আলু", farmer: "ফার্ম ফ্রেশ লিমিটেড", farmerId: "seed", price: 40, location: "চট্টগ্রাম", category: "সবজি", description: "বড় ও উন্নত মানের শীতকালীন আলু।", rating: 4.2, harvestedDays: 3, available: 400, imageName: "potato.png", status: "active", ordersCount: 12 },
  { productId: 5, name: "মিষ্টি আম", farmer: "আম বাগান", farmerId: "seed", price: 120, location: "রাজশাহী", category: "ফল", description: "রাজশাহীর সুমিষ্ট ও ফরমালিনমুক্ত আম।", rating: 4.8, harvestedDays: 2, available: 150, imageName: "mango.png", status: "active", ordersCount: 30 },
  { productId: 6, name: "দুধ", farmer: "বিশুদ্ধ দুগ্ধজাত", farmerId: "seed", price: 90, location: "ঢাকা", category: "দুগ্ধজাত পণ্য", description: "প্রতিদিন সকালের খাঁটি গরুর দুধ (প্রতি লিটার)।", rating: 4.3, harvestedDays: 1, available: 100, imageName: "milk.png", status: "active", ordersCount: 22 },
  { productId: 7, name: "ডিম", farmer: "হ্যাপি হেনস", farmerId: "seed", price: 14, location: "সিলেট", category: "মুরগি/পোল্ট্রি", description: "তাজা ফার্মের ডিম (প্রতি পিস)।", rating: 4.6, harvestedDays: 1, available: 500, imageName: "eggs.png", status: "active", ordersCount: 40 },
];

const seedSoilGuides = [
  { key: "loamy", name: "দোঁআশ মাটি", description: "সবচেয়ে উর্বর, সব ধরনের ফসলের জন্য উপযুক্ত", color: "#8FBC8F", bestCrops: ["ধান", "গম", "সবজি", "আলু"], phRange: "6.0 - 7.0", tips: "নিয়মিত জৈব কম্পোস্ট ব্যবহার করলে উর্বরতা দীর্ঘস্থায়ী হয়।" },
  { key: "clay", name: "এঁটেল মাটি", description: "ভালো পানি ধারণ ক্ষমতা, ধান চাষের জন্য আদর্শ", color: "#D2B48C", bestCrops: ["ধান", "পাট", "সরিষা"], phRange: "5.5 - 6.8", tips: "বালি ও জৈব সার মেশালে পানি নিষ্কাশন উন্নত হয়।" },
  { key: "sandy", name: "বেলে মাটি", description: "ভালো নিষ্কাশন ক্ষমতা, শাকসবজির জন্য উপযুক্ত", color: "#F4A460", bestCrops: ["গাজর", "মুলা", "বাদাম", "তরমুজ"], phRange: "5.5 - 6.5", tips: "মালচিং ও ঘন ঘন হালকা সেচ দেওয়া জরুরি।" },
];

const seedLearning = [
  { key: "art-rice-blast", type: "article", title: "ধানের ব্লাস্ট রোগ প্রতিরোধ ও প্রতিকার", summary: "প্রাথমিক লক্ষণ শনাক্তকরণ এবং নিরাপদ দমন পদ্ধতি।", category: "রোগ দমন", readTimeOrDuration: "5 মিনিট", content: "ধানের পাতায় চোখের মতো ধূসর দাগ দেখা দিলে দ্রুত ব্যবস্থা নিন। অতিরিক্ত ইউরিয়া সার বন্ধ রাখুন এবং পটাশ ও ছত্রাকনাশক সঠিক মাত্রায় প্রয়োগ করুন।" },
  { key: "art-organic-compost", type: "article", title: "ঘরে বসে জৈব কম্পোস্ট সার তৈরি", summary: "কম খরচে মাটির উর্বরতা বাড়ানোর প্রাকৃতিক উপায়।", category: "সার ব্যবস্থাপনা", readTimeOrDuration: "4 মিনিট", content: "গোবর, রান্নাঘরের বর্জ্য ও শুকনো পাতা স্তরে স্তরে সাজিয়ে ৪৫–৬০ দিন আর্দ্র অবস্থায় রাখলে উন্নত মানের কম্পোস্ট তৈরি হয়।" },
  { key: "art-drip-irrigation", type: "article", title: "ড্রিপ সেচ পদ্ধতিতে পানি সাশ্রয়", summary: "সবজি চাষে ৫০% পর্যন্ত পানি বাঁচানোর আধুনিক কৌশল।", category: "সেচ", readTimeOrDuration: "3 মিনিট", content: "ড্রিপ সেচে সরাসরি গাছের গোড়ায় ফোঁটায় ফোঁটায় পানি পৌঁছায়, ফলে বাষ্পীভবন ও আগাছার বৃদ্ধি উভয়ই কমে যায়।" },
  { key: "vid-tomato-care", type: "video", title: "টমেটোর ভালো ফলনের পূর্ণাঙ্গ গাইড", summary: "চারা রোপণ থেকে ফসল সংগ্রহ পর্যন্ত ধাপে ধাপে নির্দেশনা।", category: "সবজি চাষ", readTimeOrDuration: "8:20", url: "https://www.youtube.com/results?search_query=tomato+farming+bangla" },
  { key: "vid-soil-health", type: "video", title: "মাটির স্বাস্থ্য পরীক্ষা ও pH নিয়ন্ত্রণ", summary: "ফসল অনুযায়ী সঠিক মাটি নির্বাচন ও সার প্রয়োগ।", category: "মাটি", readTimeOrDuration: "6:45", url: "https://www.youtube.com/results?search_query=soil+health+farming+bangla" },
];

const seedMarketPrices = [
  { key: "rice-dhaka", cropName: "বাসমতি চাল", category: "শস্য", location: "ঢাকা", unit: "কেজি", minPrice: 80, maxPrice: 92, avgPrice: 86, trend: "stable", forecastNote: "আগামী সপ্তাহে দাম স্থিতিশীল থাকতে পারে।" },
  { key: "carrot-khulna", cropName: "গাজর", category: "সবজি", location: "খুলনা", unit: "কেজি", minPrice: 40, maxPrice: 52, avgPrice: 46, trend: "down", forecastNote: "শীতের সরবরাহ বাড়ায় দাম সামান্য কমছে।" },
  { key: "tomato-dhaka", cropName: "টমেটো", category: "সবজি", location: "ঢাকা", unit: "কেজি", minPrice: 55, maxPrice: 68, avgPrice: 61, trend: "down", forecastNote: "নতুন মৌসুমের টমেটো আসায় দাম সহনীয়।" },
  { key: "potato-ctg", cropName: "আলু", category: "সবজি", location: "চট্টগ্রাম", unit: "কেজি", minPrice: 36, maxPrice: 45, avgPrice: 40, trend: "up", forecastNote: "চাহিদা বাড়ায় সামান্য দাম বাড়তে পারে।" },
  { key: "mango-raj", cropName: "মিষ্টি আম", category: "ফল", location: "রাজশাহী", unit: "কেজি", minPrice: 110, maxPrice: 135, avgPrice: 122, trend: "up", forecastNote: "অফ-সিজনে চাহিদা বেশি।" },
];

const seedTasks = [
  { title: "ধানের জমিতে সেচ দিন", detail: "৬:০০ AM - ৮:০০ AM • জরুরি", dateLabel: "আজ", priority: "urgent", iconKey: "water" },
  { title: "টমেটো গাছে সার প্রয়োগ", detail: "৪:০০ PM - ৬:০০ PM", dateLabel: "আজ", priority: "normal", iconKey: "leaf" },
  { title: "আবহাওয়ার পূর্বাভাস দেখুন", detail: "যেকোনো সময়", dateLabel: "আজ", priority: "normal", iconKey: "weather" },
];

const waitForConnections = () =>
  Promise.all([
    userDB.asPromise(),
    products_db.asPromise(),
    orders_db.asPromise(),
  ]);

const runSeed = async () => {
  try {
    await waitForConnections();

    for (const p of seedProducts) {
      await Product.updateOne({ productId: p.productId }, { $setOnInsert: p }, { upsert: true });
    }
    for (const g of seedSoilGuides) {
      await SoilGuide.updateOne({ key: g.key }, { $setOnInsert: g }, { upsert: true });
    }
    for (const l of seedLearning) {
      await LearningContent.updateOne({ key: l.key }, { $setOnInsert: l }, { upsert: true });
    }
    for (const m of seedMarketPrices) {
      await MarketPrice.updateOne({ key: m.key }, { $setOnInsert: m }, { upsert: true });
    }

    const existingTasks = await FarmingTask.countDocuments({ userId: "default" });
    if (existingTasks === 0) {
      await FarmingTask.insertMany(seedTasks.map((t) => ({ ...t, userId: "default" })));
    }

    console.log("✅ Seed completed successfully!");
    console.log(`   Products: ${await Product.countDocuments()}`);
    console.log(`   Soil Guides: ${await SoilGuide.countDocuments()}`);
    console.log(`   Learning Items: ${await LearningContent.countDocuments()}`);
    console.log(`   Market Prices: ${await MarketPrice.countDocuments()}`);
    console.log(`   Default Tasks: ${await FarmingTask.countDocuments({ userId: "default" })}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
};

runSeed();
