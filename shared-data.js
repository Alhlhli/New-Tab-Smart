/* Shared authoritative data used by the New Tab UI and background worker. */
(function (root) {
  'use strict';
  root.NEW_TAB_SHARED_DATA = Object.freeze({
    cities: Object.freeze({
  "buraidah": {
    "name": "بريدة",
    "region": "منطقة القصيم • توقيت أم القرى",
    "lat": 26.3592,
    "lon": 43.9818,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "unaizah": {
    "name": "عنيزة",
    "region": "منطقة القصيم • توقيت أم القرى",
    "lat": 26.0843,
    "lon": 43.9936,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "riyadh": {
    "name": "الرياض",
    "region": "العاصمة • توقيت أم القرى",
    "lat": 24.7136,
    "lon": 46.6753,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "makkah": {
    "name": "مكة المكرمة",
    "region": "البلد الحرام • توقيت أم القرى",
    "lat": 21.3891,
    "lon": 39.8579,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "madinah": {
    "name": "المدينة المنورة",
    "region": "طيبة الطيبة • توقيت أم القرى",
    "lat": 24.5247,
    "lon": 39.5692,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "jeddah": {
    "name": "جدة",
    "region": "عروس البحر الأحمر",
    "lat": 21.5433,
    "lon": 39.1728,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "dammam": {
    "name": "الدمام والخبر",
    "region": "المنطقة الشرقية",
    "lat": 26.4207,
    "lon": 50.0888,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "ahsa": {
    "name": "الأحساء (الهفوف)",
    "region": "واحة النخيل • الشرقية",
    "lat": 25.3648,
    "lon": 49.5876,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "taif": {
    "name": "الطائف",
    "region": "عروس المصايف",
    "lat": 21.2854,
    "lon": 40.4222,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "tabuk": {
    "name": "تبوك",
    "region": "منطقة تبوك الشمالية",
    "lat": 28.3835,
    "lon": 36.5662,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "abha": {
    "name": "أبها وعسير",
    "region": "منطقة عسير الجنوبية",
    "lat": 18.2164,
    "lon": 42.5053,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "hail": {
    "name": "حائل",
    "region": "عروس الشمال",
    "lat": 27.5114,
    "lon": 41.7208,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "jazan": {
    "name": "جازان",
    "region": "لؤلؤة الجنوب",
    "lat": 16.8892,
    "lon": 42.5511,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "najran": {
    "name": "نجران",
    "region": "جنوب المملكة",
    "lat": 17.4924,
    "lon": 44.1277,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "jouf": {
    "name": "سكاكا والجوف",
    "region": "منطقة الجوف",
    "lat": 29.9697,
    "lon": 40.2064,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "yanbu": {
    "name": "ينبع البحر",
    "region": "الساحل الغربي",
    "lat": 24.09,
    "lon": 38.06,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "dubai": {
    "name": "دبي",
    "region": "دولة الإمارات العربية",
    "lat": 25.2048,
    "lon": 55.2708,
    "tz": "Asia/Dubai",
    "method": "uae"
  },
  "abudhabi": {
    "name": "أبوظبي",
    "region": "دولة الإمارات العربية",
    "lat": 24.4539,
    "lon": 54.3773,
    "tz": "Asia/Dubai",
    "method": "uae"
  },
  "manama": {
    "name": "المنامة",
    "region": "مملكة البحرين",
    "lat": 26.2285,
    "lon": 50.586,
    "tz": "Asia/Bahrain",
    "method": "mwl"
  },
  "kuwait": {
    "name": "مدينة الكويت",
    "region": "دولة الكويت الشقيقة",
    "lat": 29.3759,
    "lon": 47.9774,
    "tz": "Asia/Kuwait",
    "method": "kuwait"
  },
  "doha": {
    "name": "الدوحة",
    "region": "دولة قطر",
    "lat": 25.2854,
    "lon": 51.531,
    "tz": "Asia/Qatar",
    "method": "qatar"
  },
  "muscat": {
    "name": "مسقط",
    "region": "سلطنة عُمان",
    "lat": 23.588,
    "lon": 58.3829,
    "tz": "Asia/Muscat",
    "method": "mwl"
  },
  "cairo": {
    "name": "القاهرة",
    "region": "جمهورية مصر العربية",
    "lat": 30.0444,
    "lon": 31.2357,
    "tz": "Africa/Cairo",
    "method": "egypt"
  },
  "amman": {
    "name": "عمّان",
    "region": "المملكة الأردنية الهاشمية",
    "lat": 31.9454,
    "lon": 35.9284,
    "tz": "Asia/Amman",
    "method": "mwl"
  },
  "baghdad": {
    "name": "بغداد",
    "region": "جمهورية العراق",
    "lat": 33.3152,
    "lon": 44.3661,
    "tz": "Asia/Baghdad",
    "method": "mwl"
  },
  "jerusalem": {
    "name": "القدس الشريف",
    "region": "فلسطين المحتلة",
    "lat": 31.7683,
    "lon": 35.2137,
    "tz": "Asia/Jerusalem",
    "method": "mwl"
  },
  "rass": {
    "name": "الرس",
    "region": "منطقة القصيم • توقيت أم القرى",
    "lat": 25.8694,
    "lon": 43.4973,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "bukayriyah": {
    "name": "البكيرية",
    "region": "منطقة القصيم • توقيت أم القرى",
    "lat": 26.1442,
    "lon": 43.6593,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "badaya": {
    "name": "البدائع",
    "region": "منطقة القصيم • توقيت أم القرى",
    "lat": 25.9936,
    "lon": 43.7221,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "mithnab": {
    "name": "المذنب",
    "region": "منطقة القصيم • توقيت أم القرى",
    "lat": 25.8601,
    "lon": 44.2223,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "zulfi": {
    "name": "الزلفي",
    "region": "منطقة الرياض • توقيت أم القرى",
    "lat": 26.2995,
    "lon": 44.8154,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "majmaah": {
    "name": "المجمعة",
    "region": "منطقة الرياض • توقيت أم القرى",
    "lat": 25.9038,
    "lon": 45.3437,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "kharj": {
    "name": "الخرج",
    "region": "منطقة الرياض • توقيت أم القرى",
    "lat": 24.1556,
    "lon": 47.312,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "dawadmi": {
    "name": "الدوادمي",
    "region": "منطقة الرياض • توقيت أم القرى",
    "lat": 24.5077,
    "lon": 44.3924,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "hafar": {
    "name": "حفر الباطن",
    "region": "المنطقة الشرقية • توقيت أم القرى",
    "lat": 28.4328,
    "lon": 45.9708,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "jubail": {
    "name": "الجبيل",
    "region": "المنطقة الشرقية • توقيت أم القرى",
    "lat": 27.0174,
    "lon": 49.6225,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "khamis": {
    "name": "خميس مشيط",
    "region": "منطقة عسير • توقيت أم القرى",
    "lat": 18.306,
    "lon": 42.7289,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "bisha": {
    "name": "بيشة",
    "region": "منطقة عسير • توقيت أم القرى",
    "lat": 20.0005,
    "lon": 42.6052,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "baha": {
    "name": "الباحة",
    "region": "منطقة الباحة • توقيت أم القرى",
    "lat": 20.0129,
    "lon": 41.4677,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "arar": {
    "name": "عرعر",
    "region": "الحدود الشمالية • توقيت أم القرى",
    "lat": 30.9753,
    "lon": 41.0381,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "qurayyat": {
    "name": "القريات",
    "region": "منطقة الجوف • توقيت أم القرى",
    "lat": 31.3318,
    "lon": 37.3428,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "ula": {
    "name": "العلا",
    "region": "منطقة المدينة المنورة • توقيت أم القرى",
    "lat": 26.6085,
    "lon": 37.9232,
    "tz": "Asia/Riyadh",
    "method": "ummalqura"
  },
  "alexandria": {
    "name": "الإسكندرية",
    "region": "مصر • الهيئة المصرية العامة",
    "lat": 31.2001,
    "lon": 29.9187,
    "tz": "Africa/Cairo",
    "method": "egypt"
  },
  "sanaa": {
    "name": "صنعاء",
    "region": "اليمن • رابطة العالم الإسلامي",
    "lat": 15.3694,
    "lon": 44.191,
    "tz": "Asia/Aden",
    "method": "mwl"
  },
  "aden": {
    "name": "عدن",
    "region": "اليمن • رابطة العالم الإسلامي",
    "lat": 12.7855,
    "lon": 45.0187,
    "tz": "Asia/Aden",
    "method": "mwl"
  },
  "damascus": {
    "name": "دمشق",
    "region": "سوريا • رابطة العالم الإسلامي",
    "lat": 33.5138,
    "lon": 36.2765,
    "tz": "Asia/Damascus",
    "method": "mwl"
  },
  "beirut": {
    "name": "بيروت",
    "region": "لبنان • رابطة العالم الإسلامي",
    "lat": 33.8938,
    "lon": 35.5018,
    "tz": "Asia/Beirut",
    "method": "mwl"
  },
  "khartoum": {
    "name": "الخرطوم",
    "region": "السودان • الهيئة المصرية",
    "lat": 15.5007,
    "lon": 32.5599,
    "tz": "Africa/Khartoum",
    "method": "egypt"
  },
  "tripoli": {
    "name": "طرابلس",
    "region": "ليبيا • الهيئة المصرية",
    "lat": 32.8872,
    "lon": 13.1913,
    "tz": "Africa/Tripoli",
    "method": "egypt"
  },
  "tunis": {
    "name": "تونس العاصمة",
    "region": "تونس • رابطة العالم الإسلامي",
    "lat": 36.8065,
    "lon": 10.1815,
    "tz": "Africa/Tunis",
    "method": "mwl"
  },
  "algiers": {
    "name": "الجزائر العاصمة",
    "region": "الجزائر • رابطة العالم الإسلامي",
    "lat": 36.7538,
    "lon": 3.0588,
    "tz": "Africa/Algiers",
    "method": "mwl"
  },
  "casablanca": {
    "name": "الدار البيضاء",
    "region": "المغرب • رابطة العالم الإسلامي",
    "lat": 33.5731,
    "lon": -7.5898,
    "tz": "Africa/Casablanca",
    "method": "mwl"
  },
  "rabat": {
    "name": "الرباط",
    "region": "المغرب • رابطة العالم الإسلامي",
    "lat": 34.0209,
    "lon": -6.8416,
    "tz": "Africa/Casablanca",
    "method": "mwl"
  },
  "istanbul": {
    "name": "إسطنبول",
    "region": "تركيا • رئاسة الشؤون الدينية",
    "lat": 41.0082,
    "lon": 28.9784,
    "tz": "Europe/Istanbul",
    "method": "turkey"
  },
  "ankara": {
    "name": "أنقرة",
    "region": "تركيا • رئاسة الشؤون الدينية",
    "lat": 39.9334,
    "lon": 32.8597,
    "tz": "Europe/Istanbul",
    "method": "turkey"
  },
  "kualalumpur": {
    "name": "كوالالمبور",
    "region": "ماليزيا • معيار ماليزيا وسنغافورة",
    "lat": 3.139,
    "lon": 101.6869,
    "tz": "Asia/Kuala_Lumpur",
    "method": "singapore"
  },
  "jakarta": {
    "name": "جاكرتا",
    "region": "إندونيسيا • معيار جنوب شرق آسيا",
    "lat": -6.2088,
    "lon": 106.8456,
    "tz": "Asia/Jakarta",
    "method": "singapore"
  },
  "london": {
    "name": "لندن (London)",
    "region": "المملكة المتحدة • رابطة العالم الإسلامي",
    "lat": 51.5074,
    "lon": -0.1278,
    "tz": "Europe/London",
    "method": "mwl"
  },
  "paris": {
    "name": "باريس (Paris)",
    "region": "فرنسا • رابطة العالم الإسلامي",
    "lat": 48.8566,
    "lon": 2.3522,
    "tz": "Europe/Paris",
    "method": "mwl"
  },
  "berlin": {
    "name": "برلين (Berlin)",
    "region": "ألمانيا • رابطة العالم الإسلامي",
    "lat": 52.52,
    "lon": 13.405,
    "tz": "Europe/Berlin",
    "method": "mwl"
  },
  "newyork": {
    "name": "نيويورك (New York)",
    "region": "الولايات المتحدة • ISNA",
    "lat": 40.7128,
    "lon": -74.006,
    "tz": "America/New_York",
    "method": "isna"
  },
  "toronto": {
    "name": "تورنتو (Toronto)",
    "region": "كندا • ISNA",
    "lat": 43.6532,
    "lon": -79.3832,
    "tz": "America/Toronto",
    "method": "isna"
  }
}),
    prayerMethods: Object.freeze({
  "ummalqura": {
    "fajr": 18.5,
    "ishaMinutes": 90,
    "ramadanIshaMinutes": 120
  },
  "qatar": {
    "fajr": 18,
    "ishaMinutes": 90
  },
  "uae": {
    "fajr": 18.2,
    "isha": 18.2
  },
  "kuwait": {
    "fajr": 18,
    "isha": 17.5
  },
  "egypt": {
    "fajr": 19.5,
    "isha": 17.5
  },
  "mwl": {
    "fajr": 18,
    "isha": 17
  },
  "karachi": {
    "fajr": 18,
    "isha": 18
  },
  "isna": {
    "fajr": 15,
    "isha": 15
  },
  "turkey": {
    "fajr": 18,
    "isha": 17
  },
  "singapore": {
    "fajr": 20,
    "isha": 18
  },
  "tehran": {
    "fajr": 17.7,
    "isha": 14
  }
})
  });
})(typeof self !== 'undefined' ? self : globalThis);
