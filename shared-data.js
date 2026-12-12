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
  "nouakchott": {
    "name": "نواكشوط",
    "region": "موريتانيا",
    "lat": 18.07,
    "lon": -15.96,
    "tz": "Africa/Nouakchott",
    "method": "mwl"
  },
  "djibouti": {
    "name": "جيبوتي",
    "region": "جيبوتي",
    "lat": 11.59,
    "lon": 43.15,
    "tz": "Africa/Djibouti",
    "method": "mwl"
  },
  "mogadishu": {
    "name": "مقديشو",
    "region": "الصومال",
    "lat": 2.05,
    "lon": 45.32,
    "tz": "Africa/Mogadishu",
    "method": "mwl"
  },
  "moroni": {
    "name": "موروني",
    "region": "جزر القمر",
    "lat": -11.7,
    "lon": 43.25,
    "tz": "Indian/Comoro",
    "method": "mwl"
  },
  "kabul": {
    "name": "كابل",
    "region": "أفغانستان",
    "lat": 34.56,
    "lon": 69.21,
    "tz": "Asia/Kabul",
    "method": "karachi"
  },
  "tirana": {
    "name": "تيرانا",
    "region": "ألبانيا",
    "lat": 41.33,
    "lon": 19.82,
    "tz": "Europe/Tirane",
    "method": "mwl"
  },
  "baku": {
    "name": "باكو",
    "region": "أذربيجان",
    "lat": 40.41,
    "lon": 49.87,
    "tz": "Asia/Baku",
    "method": "mwl"
  },
  "dhaka": {
    "name": "دكا",
    "region": "بنغلاديش",
    "lat": 23.81,
    "lon": 90.41,
    "tz": "Asia/Dhaka",
    "method": "karachi"
  },
  "porto-novo": {
    "name": "بورتو نوفو",
    "region": "بنين",
    "lat": 6.5,
    "lon": 2.63,
    "tz": "Africa/Porto-Novo",
    "method": "mwl"
  },
  "bandar-seri-begawan": {
    "name": "بندر سري بكاوان",
    "region": "بروناي",
    "lat": 4.9,
    "lon": 114.94,
    "tz": "Asia/Brunei",
    "method": "mwl"
  },
  "ouagadougou": {
    "name": "واغادوغو",
    "region": "بوركينا فاسو",
    "lat": 12.37,
    "lon": -1.52,
    "tz": "Africa/Ouagadougou",
    "method": "mwl"
  },
  "yaounde": {
    "name": "ياوندي",
    "region": "الكاميرون",
    "lat": 3.85,
    "lon": 11.5,
    "tz": "Africa/Douala",
    "method": "mwl"
  },
  "ndjamena": {
    "name": "نجامينا",
    "region": "تشاد",
    "lat": 12.13,
    "lon": 15.06,
    "tz": "Africa/Ndjamena",
    "method": "mwl"
  },
  "yamoussoukro": {
    "name": "ياموسوكرو",
    "region": "ساحل العاج",
    "lat": 6.82,
    "lon": -5.28,
    "tz": "Africa/Abidjan",
    "method": "mwl"
  },
  "libreville": {
    "name": "ليبرفيل",
    "region": "الغابون",
    "lat": 0.39,
    "lon": 9.45,
    "tz": "Africa/Libreville",
    "method": "mwl"
  },
  "banjul": {
    "name": "بانجول",
    "region": "غامبيا",
    "lat": 13.45,
    "lon": -16.58,
    "tz": "Africa/Banjul",
    "method": "mwl"
  },
  "conakry": {
    "name": "كوناكري",
    "region": "غينيا",
    "lat": 9.54,
    "lon": -13.68,
    "tz": "Africa/Conakry",
    "method": "mwl"
  },
  "bissau": {
    "name": "بيساو",
    "region": "غينيا بيساو",
    "lat": 11.86,
    "lon": -15.6,
    "tz": "Africa/Bissau",
    "method": "mwl"
  },
  "georgetown": {
    "name": "جورج تاون",
    "region": "غيانا",
    "lat": 6.8,
    "lon": -58.16,
    "tz": "America/Guyana",
    "method": "mwl"
  },
  "tehran": {
    "name": "طهران",
    "region": "إيران",
    "lat": 35.69,
    "lon": 51.39,
    "tz": "Asia/Tehran",
    "method": "mwl"
  },
  "astana": {
    "name": "أستانا",
    "region": "كازاخستان",
    "lat": 51.17,
    "lon": 71.43,
    "tz": "Asia/Almaty",
    "method": "mwl"
  },
  "bishkek": {
    "name": "بيشكيك",
    "region": "قيرغيزستان",
    "lat": 42.87,
    "lon": 74.6,
    "tz": "Asia/Bishkek",
    "method": "mwl"
  },
  "male": {
    "name": "ماليه",
    "region": "المالديف",
    "lat": 4.18,
    "lon": 73.51,
    "tz": "Indian/Maldives",
    "method": "mwl"
  },
  "bamako": {
    "name": "باماكو",
    "region": "مالي",
    "lat": 12.64,
    "lon": -8,
    "tz": "Africa/Bamako",
    "method": "mwl"
  },
  "maputo": {
    "name": "مابوتو",
    "region": "موزمبيق",
    "lat": -25.97,
    "lon": 32.57,
    "tz": "Africa/Maputo",
    "method": "mwl"
  },
  "niamey": {
    "name": "نيامي",
    "region": "النيجر",
    "lat": 13.51,
    "lon": 2.13,
    "tz": "Africa/Niamey",
    "method": "mwl"
  },
  "abuja": {
    "name": "أبوجا",
    "region": "نيجيريا",
    "lat": 9.08,
    "lon": 7.4,
    "tz": "Africa/Lagos",
    "method": "mwl"
  },
  "islamabad": {
    "name": "إسلام آباد",
    "region": "باكستان",
    "lat": 33.69,
    "lon": 73.05,
    "tz": "Asia/Karachi",
    "method": "karachi"
  },
  "dakar": {
    "name": "داكار",
    "region": "السنغال",
    "lat": 14.72,
    "lon": -17.47,
    "tz": "Africa/Dakar",
    "method": "mwl"
  },
  "freetown": {
    "name": "فريتاون",
    "region": "سيراليون",
    "lat": 8.48,
    "lon": -13.23,
    "tz": "Africa/Freetown",
    "method": "mwl"
  },
  "paramaribo": {
    "name": "باراماريبو",
    "region": "سورينام",
    "lat": 5.85,
    "lon": -55.2,
    "tz": "America/Paramaribo",
    "method": "mwl"
  },
  "dushanbe": {
    "name": "دوشنبه",
    "region": "طاجيكستان",
    "lat": 38.56,
    "lon": 68.79,
    "tz": "Asia/Dushanbe",
    "method": "mwl"
  },
  "lome": {
    "name": "لومي",
    "region": "توغو",
    "lat": 6.13,
    "lon": 1.22,
    "tz": "Africa/Lome",
    "method": "mwl"
  },
  "ashgabat": {
    "name": "عشق آباد",
    "region": "تركمانستان",
    "lat": 37.96,
    "lon": 58.33,
    "tz": "Asia/Ashgabat",
    "method": "mwl"
  },
  "kampala": {
    "name": "كمبالا",
    "region": "أوغندا",
    "lat": 0.35,
    "lon": 32.58,
    "tz": "Africa/Kampala",
    "method": "mwl"
  },
  "tashkent": {
    "name": "طشقند",
    "region": "أوزبكستان",
    "lat": 41.3,
    "lon": 69.24,
    "tz": "Asia/Tashkent",
    "method": "mwl"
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
