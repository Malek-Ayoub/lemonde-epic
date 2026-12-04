import type { Restaurant } from "./types";
import { named } from "./types";

/**
 * Epic Lounge — Western cuisine, warm gold identity with white accents.
 *
 * Dish names and descriptions are bilingual: Arabic for the AR UI,
 * English for the EN UI.
 */
export const epicLounge: Restaurant = {
  slug: "epic-lounge",
  name: { en: "Epic Lounge", ar: "إيبيك لاونج" },
  tagline: {
    en: "Western cuisine, boldly composed.",
    ar: "مطبخ غربي بأسلوب جريء.",
  },
  cuisine: { en: "Western cuisine", ar: "مطبخ غربي" },
  logo: {
    src: "/images/restaurants/epic-lounge/logo.jpg",
    width: 631,
    height: 387,
  },
  logoAlt: { en: "Epic Lounge", ar: "إيبيك لاونج" },
  brand: {
    accent: "#f3b762",
    accentSoft: "#2F361C",
    accentContrast: "#ffffff",
    detail: "#d4af37",
    headingStyle: "sans",
  },
  categories: [
    {
      id: "salads",
      name: named("سلطات", "Salads"),
      image: "/images/restaurants/epic-lounge/Salads.jpg",
      items: [
        {
          id: "caesar-salad",
          name: named("سلطة سيزر بالدجاج", "Chicken Caesar Salad"),
          description: named(
            "خس روماني — دجاج مشوي — صوص سيزر — بارميزان — خبز محمص",
            "Romaine lettuce — grilled chicken — Caesar dressing — parmesan — croutons",
          ),
          price: 720,
        },
        {
          id: "shawarma-caesar-salad",
          name: named("سلطة سيزر شاورما", "Shawarma Caesar Salad"),
          description: named(
            "خس روماني — شاورما دجاج — صوص سيزر — بارميزان — خبز محمص",
            "Romaine lettuce — chicken shawarma — Caesar dressing — parmesan — croutons",
          ),
          price: 720,
        },
        {
          id: "pasta-salad",
          name: named("سلطة باستا", "Pasta Salad"),
          description: named(
            "باستا — خضار مشكلة — ذرة — صوص كريمي خفيف",
            "Pasta — mixed vegetables — corn — light creamy dressing",
          ),
          price: 725,
        },
        {
          id: "mexican-salad",
          name: named("سلطة مكسيكية", "Mexican Salad"),
          description: named(
            "خس — ذرة — فاصوليا — فليفلة — جواكامولي — صوص مكسيكي",
            "Lettuce — corn — beans — peppers — guacamole — Mexican dressing",
          ),
          price: 760,
        },
      ],
    },
    {
      id: "chicken-platters",
      name: named("شرحات دجاج", "Chicken Platters"),
      image: "/images/restaurants/epic-lounge/Chicken Platters.jpg",
      items: [
        {
          id: "grilled-chicken-slices",
          name: named("شرحات دجاج مشوية", "Grilled Chicken Slices"),
          description: named(
            "اختيار الصوص: عسل وخردل — كريمة أعشاب — كريمة فطر أو الصحي (ليمون وفطر)",
            "Sauce choice: honey mustard — herb cream — mushroom cream — or healthy (lemon & mushroom)",
          ),
          price: 850,
        },
        {
          id: "loaded-fries",
          name: named("لودد فرايز", "Loaded Fries"),
          description: named(
            "قطع دجاج مقرمشة على بطاطا مع صوصات متنوعة",
            "Crispy chicken pieces over fries with assorted sauces",
          ),
          price: 1015,
        },
        {
          id: "crispy-meal",
          name: named("وجبة كريسبي", "Crispy Meal"),
          description: named(
            "قطع دجاج مقرمشة مع اختياركم من الصوصات",
            "Crispy chicken pieces with your choice of sauces",
          ),
          price: 850,
        },
        {
          id: "escalope-platter",
          name: named("اسكالوب", "Escalope"),
          description: named(
            "قطع دجاج مقرمشة مع اختياركم من الصوصات",
            "Crispy chicken pieces with your choice of sauces",
          ),
          price: 940,
        },
        {
          id: "shish-tawook-platter",
          name: named("شيش طاووق", "Shish Tawook"),
          description: named(
            "قطع دجاج مشوية، كريم ثوم، خضار مشوية، بطاطا مقلية",
            "Grilled chicken pieces, garlic cream, grilled vegetables, fries",
          ),
          price: 720,
        },
        {
          id: "chicken-a-la-king",
          name: named("تشيكين الأكينغ", "Chicken à la King"),
          description: named(
            "قطع دجاج مع صوص كريمة أبيض، فليفلة ملونة، بصل، ذرة — يُقدَّم مع الأرز",
            "Chicken with white cream sauce, peppers, onion, corn — served with rice",
          ),
          price: 850,
        },
        {
          id: "arabic-shawarma-meal",
          name: named("وجبة شاورما عربي", "Arabic Shawarma Meal"),
          description: named(
            "شاورما دجاج — بطاطا مقلية — مخلل — ثوم — خبز عربي",
            "Chicken shawarma — fries — pickle — garlic — Arabic bread",
          ),
          price: 800,
        },
      ],
    },
    {
      id: "meat-platters",
      name: named("شرحات لحم", "Meat Platters"),
      image: "/images/restaurants/epic-lounge/Meat Platters.jpg",
      items: [
        {
          id: "swiss-steak",
          name: named("سويس ستيك", "Swiss Steak"),
          description: named(
            "قطع فيليه اللحم المشوي — صوص مينيون — ماش بوتيتو — خضار مشكلة سوتيه",
            "Grilled beef fillet — mignon sauce — mashed potato — sautéed mixed vegetables",
          ),
          price: 1900,
        },
        {
          id: "beef-stroganoff",
          name: named("ستروغونوف لحمة", "Beef Stroganoff"),
          description: named(
            "شرائح لحمة — بصل — فطر — خردل — صوص كريمة الطبخ — مخلل — يُقدَّم مع الأرز",
            "Beef strips — onion — mushroom — mustard — cooking-cream sauce — pickle — served with rice",
          ),
          price: 1420,
        },
        {
          id: "beef-scallop-meal",
          name: named("وجبة شرحات اللحم", "Beef Scallop Meal"),
          description: named(
            "مع اختياركم من صوص: العسل والخردل — الكريما بالأعشاب — الكريما بالفطر أو الصوص الصحي بالليمون والفطر",
            "With your choice of sauce: honey mustard — herb cream — mushroom cream — or healthy lemon & mushroom",
          ),
          price: 1750,
        },
      ],
    },
    {
      id: "pasta",
      name: named("باستا", "Pasta"),
      image: "/images/restaurants/epic-lounge/Pasta.jpg",
      items: [
        {
          id: "chicken-fettuccine-alfredo",
          name: named("تشيكن فوتوتشيني الفريدو", "Chicken Fettuccine Alfredo"),
          description: named(
            "شرائط الباستا مع صوص ألفريدو الإيطالي — مع قطع الدجاج المشوية",
            "Pasta strips with Italian Alfredo sauce — with grilled chicken",
          ),
          price: 850,
        },
        {
          id: "fusilli-pesto",
          name: named("فوسيلي بيستو", "Fusilli Pesto"),
          description: named(
            "باستا فوسيلي مع صوص بيستو وكريما",
            "Fusilli pasta with pesto and cream sauce",
          ),
          price: 885,
        },
      ],
    },
    {
      id: "hot-starters",
      name: named("مقبلات ساخنة", "Hot Starters"),
      image: "/images/restaurants/epic-lounge/Hot Starters.jpg",
      items: [
        {
          id: "mashed-potato-pane",
          name: named("ماش بوتيتو بانيه", "Mashed Potato Pane"),
          description: named(
            "كرات البطاطس المقلية المقرمشة مع صوص تشيدر",
            "Crispy fried potato balls with cheddar sauce",
          ),
          price: 480,
        },
        {
          id: "golden-chips",
          name: named("غولدن تشيبس", "Golden Chips"),
          description: named(
            "رقائق البطاطس الذهبية المقلية",
            "Golden fried potato chips",
          ),
          price: 480,
        },
        {
          id: "french-fries",
          name: named("فرينش فرايز", "French Fries"),
          description: named(
            "أصابع البطاطس الذهبية المقلية",
            "Golden fried potato sticks",
          ),
          price: 295,
        },
        {
          id: "shrimp",
          name: named("قريدس", "Shrimp"),
          description: named(
            "مشوي أو بانيه يُقدَّم مع صوص خاص",
            "Grilled or breaded, served with a special sauce",
          ),
          price: 1150,
        },
      ],
    },
    {
      id: "special-basket",
      name: named("سلتنا الخاصة", "Our Basket"),
      image: "/images/restaurants/epic-lounge/Our Special Basket.jpg",
      items: [
        {
          id: "mini-fajita",
          name: named("ميني ساندويتش فاهيتا", "Mini Fajita Sandwich"),
          description: named(
            "دجاج — بصل — فليفلة — ذرة — موزاريلا",
            "Chicken — onion — peppers — corn — mozzarella",
          ),
          price: 220,
        },
        {
          id: "mini-francisco",
          name: named("ميني ساندويتش فرانشيسكو", "Mini Francisco Sandwich"),
          description: named(
            "دجاج — بصل — فطر — ذرة — موزاريلا — مايونيز",
            "Chicken — onion — mushroom — corn — mozzarella — mayonnaise",
          ),
          price: 220,
        },
        {
          id: "mini-burger",
          name: named("ميني ساندويتش برغر", "Mini Burger Sandwich"),
          description: named(
            "لحم — خس — طماطم — مخلل — جبنة تشيدر",
            "Beef — lettuce — tomato — pickle — cheddar",
          ),
          price: 265,
        },
        {
          id: "mini-steak",
          name: named("ميني ساندويتش ستيك", "Mini Steak Sandwich"),
          description: named(
            "لحم — موزاريلا — صوص خاص",
            "Beef — mozzarella — special sauce",
          ),
          price: 300,
        },
        {
          id: "shawarma-bites",
          name: named("شاورما بايتس", "Shawarma Bites"),
          description: named(
            "خبز طحين — مخلل — كريم ثوم — شاورما",
            "Flour bread — pickle — garlic cream — shawarma",
          ),
          price: 180,
        },
        {
          id: "shawarma-roll",
          name: named("خرطوشة شاورما", "Shawarma Roll"),
          description: named(
            "خبز صاج — مخلل — كريم ثوم — شاورما",
            "Saj bread — pickle — garlic cream — shawarma",
          ),
          price: 180,
        },
        {
          id: "mozzarella-pane",
          name: named("موزاريلا بانيه", "Mozzarella Pane"),
          description: named(
            "أصابع الموزاريلا المقلية تُقدَّم مع الصوص الخاص",
            "Fried mozzarella sticks served with special sauce",
          ),
          price: 115,
        },
        {
          id: "basket-crispy",
          name: named("كريسبي", "Crispy"),
          description: named(
            "قطع الدجاج المقرمشة المقلية تُقدَّم مع الصوص الخاص",
            "Crispy fried chicken pieces served with special sauce",
          ),
          price: 210,
        },
      ],
    },
    {
      id: "sandwiches",
      name: named("سندويشات", "Sandwiches"),
      image: "/images/restaurants/epic-lounge/Sandwiches.jpg",
      items: [
        {
          id: "sandwich-escalope",
          name: named("اسكالوب", "Escalope"),
          description: named(
            "خبزة طرية — قطع الدجاج المقرمش — مايونيز — خس",
            "Soft bun — crispy chicken — mayonnaise — lettuce",
          ),
          price: 510,
        },
        {
          id: "sandwich-crispy",
          name: named("كريسبي", "Crispy"),
          description: named(
            "قطع دجاج مقرمش — خس — مايونيز — مخلل",
            "Crispy chicken — lettuce — mayonnaise — pickle",
          ),
          price: 510,
        },
        {
          id: "sandwich-shish",
          name: named("شيش طاووق", "Shish Tawook"),
          description: named(
            "خبزة تورتيا — قطع دجاج مشوية — كريم ثوم — مخلل",
            "Tortilla — grilled chicken — garlic cream — pickle",
          ),
          price: 510,
        },
        {
          id: "sandwich-fajita",
          name: named("فاهيتا", "Fajita"),
          description: named(
            "خبزة طرية — دجاج — بصل — فليفلة — ذرة — موزاريلا",
            "Soft bun — chicken — onion — peppers — corn — mozzarella",
          ),
          price: 570,
        },
        {
          id: "sandwich-francisco",
          name: named("فرانشيسكو", "Francisco"),
          description: named(
            "خبزة طرية — دجاج — بصل — فطر — ذرة — موزاريلا — مايونيز",
            "Soft bun — chicken — onion — mushroom — corn — mozzarella — mayonnaise",
          ),
          price: 570,
        },
        {
          id: "classic-burger",
          name: named("كلاسيك برغر", "Classic Burger"),
          description: named(
            "لحم برغر مشوي — خس — طماطم — مخلل — مايونيز — خبزة طرية",
            "Grilled burger patty — lettuce — tomato — pickle — mayonnaise — soft bun",
          ),
          price: 850,
        },
        {
          id: "cheese-burger",
          name: named("تشيز برغر", "Cheese Burger"),
          description: named(
            "لحم برغر مشوي — جبنة تشيدر — خس — طماطم — مخلل — مايونيز",
            "Grilled burger patty — cheddar — lettuce — tomato — pickle — mayonnaise",
          ),
          price: 900,
        },
        {
          id: "smash-burger",
          name: named("سماش برغر", "Smash Burger"),
          description: named(
            "طبقتين لحم برغر مشوي — بصل مكرمل — مايونيز — تشيدر — غواكمولي",
            "Two grilled burger patties — caramelized onion — mayonnaise — cheddar — guacamole",
          ),
          price: 900,
        },
        {
          id: "steak-sandwich",
          name: named("ستيك لحمة", "Steak Sandwich"),
          description: named(
            "خبزة طرية — قطع فيليه — صوص مميز — موزاريلا — بصل مكرمل",
            "Soft bun — fillet pieces — signature sauce — mozzarella — caramelized onion",
          ),
          price: 685,
        },
        {
          id: "shawarma-regular",
          name: named("شاورما عادي", "Regular Shawarma"),
          description: named(
            "خبز صاج — شاورما دجاج — مخلل — ثوم",
            "Saj bread — chicken shawarma — pickle — garlic",
          ),
          price: 325,
        },
        {
          id: "shawarma-double",
          name: named("شاورما دبل", "Double Shawarma"),
          description: named(
            "خبز صاج — كمية مضاعفة من شاورما الدجاج — مخلل — ثوم",
            "Saj bread — double chicken shawarma — pickle — garlic",
          ),
          price: 425,
        },
      ],
    },
  ],
};
