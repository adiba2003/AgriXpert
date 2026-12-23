const CITY_COORDS = {
  dhaka: { name: "ঢাকা", lat: 23.8103, lon: 90.4125 },
  "ঢাকা": { name: "ঢাকা", lat: 23.8103, lon: 90.4125 },
  chattogram: { name: "চট্টগ্রাম", lat: 22.3569, lon: 91.7832 },
  chittagong: { name: "চট্টগ্রাম", lat: 22.3569, lon: 91.7832 },
  "চট্টগ্রাম": { name: "চট্টগ্রাম", lat: 22.3569, lon: 91.7832 },
  rajshahi: { name: "রাজশাহী", lat: 24.3745, lon: 88.6042 },
  "রাজশাহী": { name: "রাজশাহী", lat: 24.3745, lon: 88.6042 },
  khulna: { name: "খুলনা", lat: 22.8456, lon: 89.5403 },
  "খুলনা": { name: "খুলনা", lat: 22.8456, lon: 89.5403 },
  sylhet: { name: "সিলেট", lat: 24.8949, lon: 91.8687 },
  "সিলেট": { name: "সিলেট", lat: 24.8949, lon: 91.8687 },
  barishal: { name: "বরিশাল", lat: 22.701, lon: 90.3535 },
  "বরিশাল": { name: "বরিশাল", lat: 22.701, lon: 90.3535 },
  rangpur: { name: "রংপুর", lat: 25.7439, lon: 89.2752 },
  "রংপুর": { name: "রংপুর", lat: 25.7439, lon: 89.2752 },
  mymensingh: { name: "ময়মনসিংহ", lat: 24.7471, lon: 90.4203 },
  "ময়মনসিংহ": { name: "ময়মনসিংহ", lat: 24.7471, lon: 90.4203 },
};

const getAdvice = (temp, humidity, rainChance) => {
  if (rainChance >= 60) {
    return "আগামী কয়েকদিন বৃষ্টির সম্ভাবনা বেশি। পাকা ফসল আগে সংগ্রহ করুন, সেচ বন্ধ রাখুন এবং জমির নালা পরিষ্কার রাখুন।";
  }
  if (temp >= 34) {
    return "তাপমাত্রা বেশি রয়েছে। সকাল ও সন্ধ্যায় হালকা সেচ দিন এবং সবজির গোড়ায় মালচিং ব্যবহার করুন।";
  }
  if (temp <= 15) {
    return "শীতল আবহাওয়া চলছে। কুয়াশা থেকে আলু ও টমেটো বাঁচাতে নিয়মিত পাতা পর্যবেক্ষণ করুন।";
  }
  if (humidity >= 80) {
    return "আর্দ্রতা বেশি — ছত্রাকজনিত রোগের ঝুঁকি থাকতে পারে। গাছের ফাঁকা জায়গা ও বাতাস চলাচল ঠিক রাখুন।";
  }
  return "কৃষিকাজের জন্য অনুকূল আবহাওয়া। নিয়মিত পরিচর্যা, আগাছা পরিষ্কার ও সময়মতো সেচ চালিয়ে যান।";
};

const describeWeatherCode = (code) => {
  if (code === 0) return "পরিষ্কার আকাশ";
  if (code <= 3) return "আংশিক মেঘলা";
  if (code === 45 || code === 48) return "কুয়াশাচ্ছন্ন";
  if (code >= 51 && code <= 67) return "হালকা/মাঝারি বৃষ্টি";
  if (code >= 80 && code <= 82) return "বৃষ্টির সম্ভাবনা";
  if (code >= 95) return "বজ্রবৃষ্টি";
  return "স্বাভাবিক আবহাওয়া";
};

export const getWeather = async (req, res) => {
  const cityKey = String(req.query.city || "dhaka").trim().toLowerCase();
  const city = CITY_COORDS[cityKey] || CITY_COORDS.dhaka;

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}` +
      `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&forecast_days=5&timezone=Asia%2FDhaka`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather provider error");

    const data = await response.json();
    const current = data.current || {};
    const daily = data.daily || {};
    const rainChance = Math.max(
      ...(daily.precipitation_probability_max || [0]).slice(0, 3)
    );

    const forecast = (daily.time || []).map((date, idx) => ({
      date,
      maxTemp: daily.temperature_2m_max?.[idx],
      minTemp: daily.temperature_2m_min?.[idx],
      rainChance: daily.precipitation_probability_max?.[idx] ?? 0,
      condition: describeWeatherCode(daily.weather_code?.[idx] ?? 1),
    }));

    return res.json({
      success: true,
      source: "open-meteo",
      city: city.name,
      current: {
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        condition: describeWeatherCode(current.weather_code ?? 1),
      },
      maxRainChanceNext3Days: rainChance,
      advice: getAdvice(
        current.temperature_2m ?? 26,
        current.relative_humidity_2m ?? 70,
        rainChance
      ),
      forecast,
    });
  } catch {
    return res.json({
      success: true,
      source: "fallback",
      city: city.name,
      current: {
        temperature: 26,
        humidity: 70,
        windSpeed: 8,
        condition: "আংশিক মেঘলা",
      },
      maxRainChanceNext3Days: 30,
      advice:
        "লাইভ আবহাওয়া সেবা এখন পাওয়া যাচ্ছে না। সাধারণ পরামর্শ: সকালে সেচ দিন এবং ফসল নিয়মিত পর্যবেক্ষণ করুন।",
      forecast: [],
    });
  }
};
