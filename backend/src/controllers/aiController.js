const KNOWLEDGE_BASE = [
  {
    keywords: ["rice", "paddy", "ধান", "ব্লাস্ট", "ব্লাইট"],
    reply:
      "ধানের সাধারণ রোগ ও প্রতিকার:\n• ব্লাস্ট রোগ: পাতায় চোখের মতো দাগ দেখা যায়। প্রতিরোধে বীজ শোধন করুন ও ট্রাইসাইক্লাজল গ্রুপের ছত্রাকনাশক বা ট্রাইকোডার্মা ব্যবহার করুন।\n• পাতাপোড়া (ব্লাইট): অতিরিক্ত ইউরিয়া কমিয়ে পটাশ সার বাড়ান এবং জমির পানি নিষ্কাশন নিশ্চিত করুন।\n• বাদামী দাগ: জৈব সার ও সুষম NPK প্রয়োগ করুন এবং আক্রান্ত পাতা সরিয়ে ফেলুন।",
  },
  {
    keywords: ["tomato", "টমেটো"],
    reply:
      "টমেটো চাষের পরামর্শ:\n• রোদযুক্ত ও দোঁআশ মাটি নির্বাচন করুন (pH 6.0–6.8)।\n• লেট ব্লাইট থেকে বাঁচতে সকালে সেচ দিন এবং পাতায় পানি জমতে দেবেন না।\n• ফলন বাড়াতে ফুল আসার সময় বোরন ও পটাশ সার দিন এবং মাচায় গাছ বেঁধে দিন।",
  },
  {
    keywords: ["potato", "আলু"],
    reply:
      "আলু চাষ ও পরিচর্যা:\n• শীতকালীন সময়ে বেলে-দোঁআশ মাটি আলুর জন্য সেরা।\n• নাবি ধসা (Late Blight) প্রতিরোধে কুয়াশাচ্ছন্ন আবহাওয়ায় নিয়মিত জমি পর্যবেক্ষণ করুন।\n• চারা রোপণের ৩০–৩৫ দিন পর মাটি তুলে (হিলিং) দিন।",
  },
  {
    keywords: ["fertilizer", "সার", "ইউরিয়া", "npk", "পটাশ"],
    reply:
      "সুষম সার ব্যবহারের নিয়ম:\n• জমি তৈরির সময় গোবর/কম্পোস্ট সার ব্যবহার করুন।\n• ধান ও সবজিতে ইউরিয়া একসাথে না দিয়ে ২–৩ কিস্তিতে দিন।\n• ফুল ও ফলের মান বাড়াতে TSP ও MP (পটাশ) সঠিক মাত্রায় দিন। মাটি পরীক্ষা করে সার দিলে খরচ ও অপচয় উভয়ই কমে।",
  },
  {
    keywords: ["soil", "মাটি", "উর্বরতা", "ph"],
    reply:
      "মাটির স্বাস্থ্য ভালো রাখার উপায়:\n• দোঁআশ মাটি বেশিরভাগ ফসলের জন্য সেরা, এঁটেল মাটি ধান চাষে এবং বেলে-দোঁআশ মাটি সবজিতে ভালো।\n• প্রতি মৌসুমে কম্পোস্ট, ভার্মি-কম্পোস্ট ও সবুজ সার যোগ করুন।\n• একই জমিতে বারবার একই ফসল না করে শস্য পর্যায় (crop rotation) অনুসরণ করুন।",
  },
  {
    keywords: ["pesticide", "পোকা", "কীটনাশক", "organic", "জৈব"],
    reply:
      "জৈব ও নিরাপদ কীটপতঙ্গ নিয়ন্ত্রণ:\n• নিম তেল স্প্রে (প্রতি লিটার পানিতে ৫ মিলি নিম তেল + সামান্য তরল সাবান)।\n• জাব পোকা ও সাদা মাছির জন্য হলুদ আঠালো ফাঁদ ব্যবহার করুন।\n• রসুন-মরিচের দ্রবণ হালকা আক্রমণে খুব কার্যকর।\n• রাসায়নিক কীটনাশক সবসময় শেষ উপায় হিসেবে ও সঠিক মাত্রায় ব্যবহার করুন।",
  },
  {
    keywords: ["water", "irrigation", "সেচ", "পানি"],
    reply:
      "দক্ষ সেচ ব্যবস্থাপনা:\n• সকাল ৬–৮টা অথবা বিকেলে সেচ দিন — এতে বাষ্পীভবন কম হয়।\n• সবজির জন্য ড্রিপ সেচ ও মালচিং ব্যবহার করলে ৫০% পর্যন্ত পানি বাঁচে।\n• বৃষ্টির পূর্বাভাস থাকলে সেচ বন্ধ রাখুন এবং জমিতে জলাবদ্ধতা হতে দেবেন না।",
  },
  {
    keywords: ["winter", "শীত", "শীতকালীন", "সবজি", "vegetable"],
    reply:
      "শীতকালীন জনপ্রিয় সবজি (অক্টোবর–ফেব্রুয়ারি):\n• ফুলকপি, বাঁধাকপি, গাজর, মুলা, টমেটো, শিম, পালং শাক, লালশাক ও লাউ।\n• মাটি ঝুরঝুরে করে বেড তৈরি করুন এবং পর্যাপ্ত রোদ পায় এমন জায়গা নির্বাচন করুন।",
  },
  {
    keywords: ["mango", "আম", "ফল", "fruit"],
    reply:
      "আম বাগানের পরিচর্যা:\n• মুকুল আসার আগে ও মটরদানার মতো ফল হলে ছত্রাকনাশক ও কীটনাশকের সঠিক পরামর্শ নিন।\n• গাছের গোড়ায় নিয়মিত জৈব সার ও খরা মৌসুমে হালকা সেচ দিন।",
  },
  {
    keywords: ["weather", "rain", "আবহাওয়া", "বৃষ্টি", "গরম", "তাপ"],
    reply:
      "আবহাওয়া ভিত্তিক পরামর্শ:\n• ভারী বৃষ্টির আগে পাকা ধান কেটে নিন ও সবজির নালা পরিষ্কার রাখুন।\n• অতিরিক্ত গরমে সন্ধ্যায় হালকা সেচ ও মালচিং করুন।\n• লাইভ আবহাওয়া দেখতে অ্যাপের 'ক্যালেন্ডার / আবহাওয়া' পেজে যান।",
  },
  {
    keywords: ["price", "market", "দাম", "বাজার"],
    reply:
      "বাজারদর ও বিক্রয় পরামর্শ:\n• ফসল তোলার পর সরাসরি বাজারে না গিয়ে AgriXpert-এর মাধ্যমে স্থানীয় ক্রেতাদের কাছে বিক্রি করলে মধ্যস্বত্বভোগীর খরচ কমে।\n• আমাদের /api/resources/market-prices সেকশন থেকে সাম্প্রতিক বাজারদর ও ট্রেন্ড দেখতে পারবেন।",
  },
  {
    keywords: ["poultry", "chicken", "egg", "মুরগি", "ডিম", "cow", "milk", "গরু", "দুধ"],
    reply:
      "পোল্ট্রি ও ডেইরি খামার পরামর্শ:\n• খামারে পরিষ্কার পানি, বায়ুচলাচল ও নিয়মিত টিকা নিশ্চিত করুন।\n• দুধ উৎপাদনের জন্য সবুজ ঘাস, খড় ও সুষম দানাদার খাদ্য দিন।\n• অসুস্থ পশু বা পাখিকে দ্রুত আলাদা করে প্রাণিসম্পদ বিশেষজ্ঞের সাথে যোগাযোগ করুন।",
  },
];

const getRuleBasedReply = (message) => {
  const q = message.toLowerCase();
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => q.includes(kw.toLowerCase()))) {
      return entry.reply;
    }
  }
  return (
    "আপনার প্রশ্নটি ভালোভাবে বুঝতে ফসলের নাম ও সমস্যাটি একটু বিস্তারিত লিখুন (যেমন: 'ধানের পাতা হলুদ হয়ে যাচ্ছে', 'টমেটোতে সার দেওয়ার নিয়ম', বা 'শীতকালীন সবজি')।\n\n" +
    "আপনি এই বিষয়গুলোও জিজ্ঞাসা করতে পারেন:\n• ধানের রোগ\n• সার ব্যবহারের নিয়ম\n• মাটির স্বাস্থ্য\n• জৈব কীটনাশক\n• সেচ ব্যবস্থা"
  );
};

const callGemini = async (message) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const prompt = [
    "You are AgriXpert, a helpful agricultural assistant for farmers in Bangladesh.",
    "Respond clearly in the same language as the user (default Bengali if Bengali is used).",
    "Keep advice practical, concise (4-8 bullet points or short paragraphs), and safe.",
    `User question: ${message}`,
  ].join("\n\n");

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.4, maxOutputTokens: 500 },
    }),
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
};

export const chatWithAI = async (req, res, next) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Please provide a message.",
      });
    }

    let reply = null;
    let source = "knowledge-base";

    try {
      reply = await callGemini(message);
      if (reply) source = "gemini";
    } catch {
      reply = null;
    }

    if (!reply) {
      reply = getRuleBasedReply(message);
    }

    res.json({
      success: true,
      reply,
      source,
    });
  } catch (err) {
    next(err);
  }
};
