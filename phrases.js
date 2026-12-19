const PHRASES = [
  {
    "category": "Greetings & introductions",
    "items": [
      {
        "bangla": "হ্যালো।",
        "hungarian": "Szia."
      },
      {
        "bangla": "আপনি কেমন আছেন?",
        "hungarian": "Hogy van?"
      },
      {
        "bangla": "আমি ভালো আছি।",
        "hungarian": "Jól vagyok."
      },
      {
        "bangla": "আপনার নাম কী?",
        "hungarian": "Hogy hívják?"
      },
      {
        "bangla": "আমার নাম ...",
        "hungarian": "A nevem ..."
      },
      {
        "bangla": "আপনি কোথা থেকে এসেছেন?",
        "hungarian": "Honnan jött?"
      },
      {
        "bangla": "আমি বাংলাদেশ থেকে এসেছি।",
        "hungarian": "Bangladesből jöttem."
      },
      {
        "bangla": "আপনার সাথে পরিচিত হয়ে ভালো লাগলো।",
        "hungarian": "Örülök, hogy megismerhetem."
      },
      {
        "bangla": "আপনি কি ইংরেজি বলতে পারেন?",
        "hungarian": "Beszél angolul?"
      },
      {
        "bangla": "আবার দেখা হবে।",
        "hungarian": "Viszontlátásra."
      }
    ]
  },
  {
    "category": "At home",
    "items": [
      {
        "bangla": "আপনি কোথায় থাকেন?",
        "hungarian": "Hol lakik?"
      },
      {
        "bangla": "আমি হাঙ্গেরিতে থাকি।",
        "hungarian": "Magyarországon lakom."
      },
      {
        "bangla": "আপনি কি একা থাকেন?",
        "hungarian": "Egyedül lakik?"
      },
      {
        "bangla": "আমি বাসায় আছি।",
        "hungarian": "Otthon vagyok."
      },
      {
        "bangla": "দরজাটি বন্ধ করুন।",
        "hungarian": "Csukja be az ajtót."
      },
      {
        "bangla": "দয়া করে আলো জ্বালান।",
        "hungarian": "Kapcsolja fel a villanyt."
      },
      {
        "bangla": "আমি একটু বিশ্রাম নিতে চাই।",
        "hungarian": "Szeretnék egy kicsit pihenni."
      },
      {
        "bangla": "পানি কোথায়?",
        "hungarian": "Hol van a víz?"
      },
      {
        "bangla": "আমি ঘুমাতে যাচ্ছি।",
        "hungarian": "Megyek aludni."
      },
      {
        "bangla": "শুভ রাত্রি।",
        "hungarian": "Jó éjszakát."
      }
    ]
  },
  {
    "category": "Shopping",
    "items": [
      {
        "bangla": "এটার দাম কত?",
        "hungarian": "Mennyibe kerül?"
      },
      {
        "bangla": "এটি খুব দামি।",
        "hungarian": "Ez nagyon drága."
      },
      {
        "bangla": "কিছুটা কম হবে?",
        "hungarian": "Lehet egy kicsit olcsóbb?"
      },
      {
        "bangla": "আমি এটি কিনতে চাই।",
        "hungarian": "Ezt szeretném megvenni."
      },
      {
        "bangla": "আপনার কাছে কি অন্য সাইজ আছে?",
        "hungarian": "Van más méretben?"
      },
      {
        "bangla": "আমি শুধু দেখছি।",
        "hungarian": "Csak nézelődöm."
      },
      {
        "bangla": "আমি কি কার্ড দিয়ে পেমেন্ট করতে পারি?",
        "hungarian": "Fizethetek kártyával?"
      },
      {
        "bangla": "একটি ব্যাগ দেবেন?",
        "hungarian": "Kaphatok egy zacskót?"
      },
      {
        "bangla": "রসিদটি দেবেন, দয়া করে।",
        "hungarian": "A blokkot kérem."
      },
      {
        "bangla": "ধন্যবাদ, বিদায়।",
        "hungarian": "Köszönöm, viszlát."
      }
    ]
  },
  {
    "category": "Restaurant & food",
    "items": [
      {
        "bangla": "আমি একটি টেবিল চাই।",
        "hungarian": "Szeretnék egy asztalt."
      },
      {
        "bangla": "মেনু দিতে পারবেন?",
        "hungarian": "Megkaphatnám az étlapot?"
      },
      {
        "bangla": "আমি পানি চাই।",
        "hungarian": "Vizet kérek."
      },
      {
        "bangla": "আমি ক্ষুধার্ত।",
        "hungarian": "Éhes vagyok."
      },
      {
        "bangla": "আমি নিরামিষ খাবার চাই।",
        "hungarian": "Vegetáriánus ételt szeretnék."
      },
      {
        "bangla": "এতে কি মাংস আছে?",
        "hungarian": "Van benne hús?"
      },
      {
        "bangla": "খাবারটি খুব সুস্বাদু।",
        "hungarian": "Nagyon finom az étel."
      },
      {
        "bangla": "বিল দিতে পারবেন?",
        "hungarian": "Kérhetem a számlát?"
      },
      {
        "bangla": "আমি প্যাক করে নিতে চাই।",
        "hungarian": "Elvitelre szeretném."
      },
      {
        "bangla": "ধন্যবাদ, সবকিছু ভালো ছিল।",
        "hungarian": "Köszönöm, minden finom volt."
      }
    ]
  },
  {
    "category": "Work & colleagues",
    "items": [
      {
        "bangla": "আপনি কোথায় কাজ করেন?",
        "hungarian": "Hol dolgozik?"
      },
      {
        "bangla": "আমি এখানে কাজ করি।",
        "hungarian": "Itt dolgozom."
      },
      {
        "bangla": "আজ আমার কাজ আছে।",
        "hungarian": "Ma dolgozom."
      },
      {
        "bangla": "আমি কাজে দেরি করেছি।",
        "hungarian": "Elkéstem a munkából."
      },
      {
        "bangla": "আজ কখন কাজ শুরু হবে?",
        "hungarian": "Mikor kezdődik ma a munka?"
      },
      {
        "bangla": "আমার একটু সাহায্য দরকার।",
        "hungarian": "Egy kis segítségre van szükségem."
      },
      {
        "bangla": "আপনি কি আমাকে সাহায্য করতে পারেন?",
        "hungarian": "Tudna segíteni?"
      },
      {
        "bangla": "আমি বুঝতে পারিনি।",
        "hungarian": "Nem értettem."
      },
      {
        "bangla": "দয়া করে আবার বলুন।",
        "hungarian": "Kérem, mondja el még egyszer."
      },
      {
        "bangla": "আগামীকাল দেখা হবে।",
        "hungarian": "Holnap találkozunk."
      }
    ]
  },
  {
    "category": "Travel & transport",
    "items": [
      {
        "bangla": "বাস স্টেশন কোথায়?",
        "hungarian": "Hol van a buszmegálló?"
      },
      {
        "bangla": "ট্রেন স্টেশন কোথায়?",
        "hungarian": "Hol van a vasútállomás?"
      },
      {
        "bangla": "এই বাস কি বুদাপেস্ট যায়?",
        "hungarian": "Ez a busz Budapestre megy?"
      },
      {
        "bangla": "একটি টিকিট চাই।",
        "hungarian": "Egy jegyet kérek."
      },
      {
        "bangla": "ট্রেন কখন ছাড়বে?",
        "hungarian": "Mikor indul a vonat?"
      },
      {
        "bangla": "এখানে কি ট্যাক্সি পাওয়া যাবে?",
        "hungarian": "Lehet itt taxit találni?"
      },
      {
        "bangla": "আমি হারিয়ে গেছি।",
        "hungarian": "Eltévedtem."
      },
      {
        "bangla": "দয়া করে আমাকে ঠিকানা খুঁজে দিন।",
        "hungarian": "Kérem, segítsen megtalálni a címet."
      },
      {
        "bangla": "এখানে নামতে হবে?",
        "hungarian": "Itt kell leszállnom?"
      },
      {
        "bangla": "ধন্যবাদ, শুভ যাত্রা।",
        "hungarian": "Köszönöm, jó utat!"
      }
    ]
  },
  {
    "category": "Doctor & pharmacy",
    "items": [
      {
        "bangla": "আমি অসুস্থ।",
        "hungarian": "Beteg vagyok."
      },
      {
        "bangla": "আমার মাথা ব্যথা করছে।",
        "hungarian": "Fáj a fejem."
      },
      {
        "bangla": "আমার পেটে ব্যথা করছে।",
        "hungarian": "Fáj a hasam."
      },
      {
        "bangla": "আমার জ্বর হয়েছে।",
        "hungarian": "Lázas vagyok."
      },
      {
        "bangla": "আমার একজন ডাক্তার দরকার।",
        "hungarian": "Orvosra van szükségem."
      },
      {
        "bangla": "নিকটতম ফার্মেসি কোথায়?",
        "hungarian": "Hol van a legközelebbi gyógyszertár?"
      },
      {
        "bangla": "এই ওষুধটি কীভাবে খাব?",
        "hungarian": "Hogyan kell szedni ezt a gyógyszert?"
      },
      {
        "bangla": "আমার অ্যালার্জি আছে।",
        "hungarian": "Allergiás vagyok."
      },
      {
        "bangla": "আমি জরুরি সাহায্য চাই।",
        "hungarian": "Sürgős segítségre van szükségem."
      },
      {
        "bangla": "দয়া করে অ্যাম্বুলেন্স ডাকুন।",
        "hungarian": "Kérem, hívjon mentőt."
      }
    ]
  },
  {
    "category": "Friends & social life",
    "items": [
      {
        "bangla": "আপনি কি ব্যস্ত?",
        "hungarian": "Elfoglalt?"
      },
      {
        "bangla": "আপনি কি কফি খাবেন?",
        "hungarian": "Kér egy kávét?"
      },
      {
        "bangla": "চলুন একসাথে যাই।",
        "hungarian": "Menjünk együtt."
      },
      {
        "bangla": "আপনি কি আজ ফ্রি আছেন?",
        "hungarian": "Ráér ma?"
      },
      {
        "bangla": "আপনার সাথে কথা বলে ভালো লাগলো।",
        "hungarian": "Jó volt beszélgetni Önnel."
      },
      {
        "bangla": "আপনি কোথায় যাচ্ছেন?",
        "hungarian": "Hová megy?"
      },
      {
        "bangla": "আমি বন্ধুদের সাথে দেখা করব।",
        "hungarian": "Találkozom a barátaimmal."
      },
      {
        "bangla": "আপনি কি আমাকে ফোন করবেন?",
        "hungarian": "Felhív engem?"
      },
      {
        "bangla": "আমাকে একটি মেসেজ পাঠান।",
        "hungarian": "Küldjön nekem egy üzenetet."
      },
      {
        "bangla": "আপনার দিনটি ভালো কাটুক।",
        "hungarian": "Szép napot kívánok!"
      }
    ]
  },
  {
    "category": "Phone & communication",
    "items": [
      {
        "bangla": "আপনার ফোন নম্বর কত?",
        "hungarian": "Mi a telefonszáma?"
      },
      {
        "bangla": "আমাকে ফোন করুন।",
        "hungarian": "Hívjon fel."
      },
      {
        "bangla": "আমি এখন কথা বলতে পারছি না।",
        "hungarian": "Most nem tudok beszélni."
      },
      {
        "bangla": "আপনার কথা শুনতে পাচ্ছি না।",
        "hungarian": "Nem hallom Önt."
      },
      {
        "bangla": "একটু অপেক্ষা করুন।",
        "hungarian": "Várjon egy kicsit."
      },
      {
        "bangla": "ইন্টারনেট কাজ করছে না।",
        "hungarian": "Nem működik az internet."
      },
      {
        "bangla": "আপনি কি আমাকে শুনতে পাচ্ছেন?",
        "hungarian": "Hall engem?"
      },
      {
        "bangla": "আমি আপনাকে পরে ফোন করব।",
        "hungarian": "Később felhívom."
      },
      {
        "bangla": "আপনার মেসেজ পেয়েছি।",
        "hungarian": "Megkaptam az üzenetét."
      },
      {
        "bangla": "আপনাকে পরে জানাব।",
        "hungarian": "Később szólok Önnek."
      }
    ]
  },
  {
    "category": "Common questions & help",
    "items": [
      {
        "bangla": "এটা কী?",
        "hungarian": "Mi ez?"
      },
      {
        "bangla": "এটা কোথায়?",
        "hungarian": "Hol van ez?"
      },
      {
        "bangla": "এখন কয়টা বাজে?",
        "hungarian": "Hány óra van?"
      },
      {
        "bangla": "আপনি কি আমাকে বুঝতে পারছেন?",
        "hungarian": "Érti, amit mondok?"
      },
      {
        "bangla": "আমি হাঙ্গেরিয়ান শিখছি।",
        "hungarian": "Magyarul tanulok."
      },
      {
        "bangla": "আমি একটু হাঙ্গেরিয়ান বলতে পারি।",
        "hungarian": "Beszélek egy kicsit magyarul."
      },
      {
        "bangla": "দয়া করে ধীরে কথা বলুন।",
        "hungarian": "Kérem, beszéljen lassabban."
      },
      {
        "bangla": "আমি বুঝতে পারছি না।",
        "hungarian": "Nem értem."
      },
      {
        "bangla": "সমস্যা নেই।",
        "hungarian": "Semmi baj."
      },
      {
        "bangla": "অনেক ধন্যবাদ।",
        "hungarian": "Nagyon köszönöm."
      }
    ]
  }
];