import type { Restaurant } from "./types";
import { named } from "./types";

/**
 * Le Monde — Eastern cuisine, steel-blue identity with gold & white accents.
 *
 * Dish names are bilingual: Arabic for the AR UI, English for the EN UI.
 */
export const leMonde: Restaurant = {
  slug: "le-monde",
  name: { en: "Le Monde", ar: "لو موند" },
  tagline: {
    en: "Eastern cuisine, quietly refined.",
    ar: "مطبخ شرقي بلمسة راقية.",
  },
  cuisine: { en: "Eastern cuisine", ar: "مطبخ شرقي" },
  logo: {
    src: "/images/restaurants/le-monde/logo.jpg",
    width: 1280,
    height: 905,
    displayAspect: 8 / 7,
    blend: "multiply",
  },
  logoAlt: { en: "Le Monde", ar: "لو موند" },
  brand: {
    accent: "#7393B3",
    accentSoft: "#1a2838",
    accentContrast: "#ffffff",
    detail: "#d4af37",
    headingStyle: "serif",
  },
  categories: [
    {
      id: "salads",
      name: named("سلطات", "Salads"),
      image: "/images/restaurants/le-monde/Salads.jpg",
      items: [
        {
          id: "fattoush",
          name: named("فتوش", "Fattoush"),
          description: named(
            "خس — بندورة — خيار — فجل — نعناع — خبز محمص — دبس رمان",
            "Lettuce — tomato — cucumber — radish — mint — toasted bread — pomegranate molasses",
          ),
          price: 515,
        },
        {
          id: "tabbouleh",
          name: named("تبولة", "Tabbouleh"),
          description: named(
            "بقدونس — برغل ناعم — بندورة — بصل أخضر — ليمون — زيت زيتون",
            "Parsley — fine bulgur — tomato — green onion — lemon — olive oil",
          ),
          price: 490,
        },
        {
          id: "Arugula",
          name: named("جرجير", "Arugula"),
          description: named(
            "جرجير طازج — بندورة — بصل — جوز — دبس رمان — زيت زيتون",
            "Fresh arugula — tomato — onion — walnuts — pomegranate molasses — olive oil",
          ),
          price: 490,
        },
        {
          id: "armenian",
          name: named("أرمنية", "Armenian Salad"),
          description: named(
            "بندورة — فليفلة — بصل — بقدونس — زيت زيتون — ليمون",
            "Tomato — peppers — onion — parsley — olive oil — lemon",
          ),
          price: 395,
        },
        {
          id: "Weeds",
          name: named("حشائش", "Greens Salad"),
          description: named(
            "تشكيلة خضار ورقية طازجة — ليمون — زيت زيتون",
            "Assorted fresh leafy greens — lemon — olive oil",
          ),
          price: 390,
        },
        {
          id: "greek",
          name: named("يونانية", "Greek Salad"),
          description: named(
            "بندورة — خيار — زيتون — جبنة فيتا — بصل — زعتر — زيت زيتون",
            "Tomato — cucumber — olives — feta — onion — oregano — olive oil",
          ),
          price: 515,
        },
        {
          id: "seasonal",
          name: named("موسم", "Seasonal Salad"),
          description: named(
            "خضار موسمية طازجة — ليمون — زيت زيتون",
            "Fresh seasonal vegetables — lemon — olive oil",
          ),
          price: 390,
        },
        {
          id: "peeler",
          name: named("مقشرة", "Peeler Salad"),
          description: named(
            "خيار مقشر — بندورة — بقدونس — ليمون — زيت زيتون",
            "Peeled cucumber — tomato — parsley — lemon — olive oil",
          ),
          price: 390,
        },
        {
          id: "caesar-plain",
          name: named("سيزر عادي", "Classic Caesar"),
          description: named(
            "خس روماني — صوص سيزر — بارميزان — خبز محمص",
            "Romaine lettuce — Caesar dressing — parmesan — croutons",
          ),
          price: 720,
        },
        {
          id: "caesar-shawarma",
          name: named("سيزر شاورما", "Shawarma Caesar"),
          description: named(
            "خس روماني — شاورما دجاج — صوص سيزر — بارميزان — خبز محمص",
            "Romaine lettuce — chicken shawarma — Caesar dressing — parmesan — croutons",
          ),
          price: 720,
        },
        {
          id: "coleslaw",
          name: named("كول سلو", "Coleslaw"),
          description: named(
            "ملفوف أبيض — جزر — صوص كول سلو كريمي",
            "White cabbage — carrot — creamy coleslaw dressing",
          ),
          price: 390,
        },
      ],
    },
    {
      id: "cold-starters",
      name: named("مقبلات باردة", "Cold Starters"),
      image: "/images/restaurants/le-monde/Cold Starters.jpg",
      items: [
        {
          id: "hummus",
          name: named("حمص", "Hummus"),
          description: named(
            "حمص مهروس — طحينة — ليمون — زيت زيتون",
            "Chickpeas — tahini — lemon — olive oil",
          ),
          price: 265,
        },
        {
          id: "hummus-beirut",
          name: named("حمص بيروتي", "Beirut Hummus"),
          description: named(
            "حمص — طحينة — ثوم — بهارات بيروتية — زيت زيتون",
            "Hummus — tahini — garlic — Beirut spices — olive oil",
          ),
          price: 295,
        },
        {
          id: "hummus-rata",
          name: named("حمص راتا", "Rata Hummus"),
          description: named(
            "حمص — طحينة — لبنة — ثوم — نعناع",
            "Hummus — tahini — labneh — garlic — mint",
          ),
          price: 295,
        },
        {
          id: "mutabbal",
          name: named("متبل", "Mutabbal"),
          description: named(
            "باذنجان مشوي — طحينة — ثوم — ليمون — زيت زيتون",
            "Grilled eggplant — tahini — garlic — lemon — olive oil",
          ),
          price: 275,
        },
        {
          id: "muhammara",
          name: named("محمرة", "Muhammara"),
          description: named(
            "فليفلة حمراء — جوز — دبس رمان — خبز محمص — زيت زيتون",
            "Red peppers — walnuts — pomegranate molasses — toasted bread — olive oil",
          ),
          price: 285,
        },
        {
          id: "garlic cream",
          name: named("كريم ثوم", "Garlic Cream"),
          description: named(
            "ثوم مهروس — زيت نباتي — ليمون",
            "Crushed garlic — vegetable oil — lemon",
          ),
          price: 235,
        },
        {
          id: "mayonnaise",
          name: named("مايونيز", "Mayonnaise"),
          description: named(
            "مايونيز منزلي كريمي",
            "Homemade creamy mayonnaise",
          ),
          price: 260,
        },
        {
          id: "labneh-garlic",
          name: named("لبنة متومة", "Garlic Labneh"),
          description: named(
            "لبنة طازجة — ثوم — زيت زيتون — زعتر",
            "Fresh labneh — garlic — olive oil — zaatar",
          ),
          price: 305,
        },
        {
          id: "pickles",
          name: named("مخلل", "Pickles"),
          description: named(
            "تشكيلة مخللات شرقية مشكلة",
            "Assorted Eastern pickles",
          ),
          price: 250,
        },
        {
          id: "raw lean meat",
          name: named("هبرة نية", "Raw Lean Meat"),
          description: named(
            "هبرة نية طازجة — بصل — بهارات — زيت زيتون",
            "Fresh raw lean beef — onion — spices — olive oil",
          ),
          price: 935,
        },
        {
          id: "kibbeh-nayyeh",
          name: named("كبة نية", "Kibbeh Nayyeh"),
          description: named(
            "لحم نيء مفروم — برغل ناعم — بصل — بهارات",
            "Raw minced meat — fine bulgur — onion — spices",
          ),
          price: 935,
        },
        {
          id: "yalanji",
          name: named("يالنجي", "Yalanji"),
          description: named(
            "ورق عنب محشي أرز وخضار — زيت زيتون — ليمون",
            "Vine leaves stuffed with rice and vegetables — olive oil — lemon",
          ),
          price: 285,
        },
        {
          id: "sorke",
          name: named("سوركي", "Sorke"),
          description: named(
            "جبنة سوركي تقليدية — زيت زيتون — زعتر",
            "Traditional sorke cheese — olive oil — zaatar",
          ),
          price: 285,
        },
        {
          id: "raheb",
          name: named("راهب", "Raheb"),
          description: named(
            "باذنجان مشوي — بندورة — فليفلة — ثوم — زيت زيتون",
            "Grilled eggplant — tomato — peppers — garlic — olive oil",
          ),
          price: 295,
        },
        {
          id: "Chicken Tagine",
          name: named("طاجن دجاج", "Chicken Tagine"),
          description: named(
            "دجاج — بندورة — ثوم — بهارات — زيت زيتون — بارد",
            "Chicken — tomato — garlic — spices — olive oil — served cold",
          ),
          price: 370,
        },
        {
          id: "Cauliflower Casserole",
          name: named("طاجن زهرة", "Cauliflower Casserole"),
          description: named(
            "زهرة — بندورة — ثوم — بهارات — زيت زيتون — بارد",
            "Cauliflower — tomato — garlic — spices — olive oil — served cold",
          ),
          price: 370,
        },
        {
          id: "Labneh with olives",
          name: named("لبنة زيتون", "Labneh with Olives"),
          description: named(
            "لبنة طازجة — زيتون أخضر — زيت زيتون — زعتر",
            "Fresh labneh — green olives — olive oil — zaatar",
          ),
          price: 305,
        },
        {
          id: "extra cheeses",
          name: named("اجبان اكسترا", "Extra Cheeses"),
          description: named(
            "تشكيلة أجبان شرقية مشكلة",
            "Assorted Eastern cheeses",
          ),
          price: 350,
        },
        {
          id: "olive salad",
          name: named("سلطة زيتون", "Olive Salad"),
          description: named(
            "زيتون أسود وأخضر — بندورة — بصل — زيت زيتون",
            "Black and green olives — tomato — onion — olive oil",
          ),
          price: 265,
        },
        {
          id: "mushroom salad",
          name: named("سلطة فطر", "Mushroom Salad"),
          description: named(
            "فطر طازج — ثوم — بقدونس — ليمون — زيت زيتون",
            "Fresh mushrooms — garlic — parsley — lemon — olive oil",
          ),
          price: 390,
        },
      ],
    },
    {
      id: "mains",
      name: named("أطباق رئيسية", "Main Course"),
      image: "/images/restaurants/le-monde/Main Course.jpg",
      items: [
        {
          id: "meat chunks",
          name: named("شقف", "Meat Chunks"),
          description: named(
            "قطع لحم مشوية — خضار مشوية — ثوم — يُقدَّم مع أرز أو بطاطا",
            "Grilled meat chunks — grilled vegetables — garlic — served with rice or fries",
          ),
          price: 3680,
        },
        {
          id: "kebab",
          name: named("كباب", "Kebab"),
          description: named(
            "كباب لحم مشوي — بصل — بقدونس — بهارات — يُقدَّم مع أرز أو بطاطا",
            "Grilled minced meat kebab — onion — parsley — spices — served with rice or fries",
          ),
          price: 3160,
        },
        {
          id: "shish kebab",
          name: named("شيش", "Shish"),
          description: named(
            "قطع دجاج مشوية على أسياخ — ثوم — بهارات — يُقدَّم مع أرز أو بطاطا",
            "Grilled chicken skewers — garlic — spices — served with rice or fries",
          ),
          price: 1930,
        },
        {
          id: "chicken",
          name: named("فروج", "Chicken"),
          description: named(
            "فروج مشوي كامل أو نصف — ثوم — ليمون — بهارات",
            "Whole or half grilled chicken — garlic — lemon — spices",
          ),
          price: 1930,
        },
        {
          id: "Boneless chicken thighs",
          name: named("فخاد مسحبة", "Boneless Chicken Thighs"),
          description: named(
            "فخاد دجاج مسحبة مشوية — ثوم — بهارات",
            "Boneless grilled chicken thighs — garlic — spices",
          ),
          price: 410,
        },
        {
          id: "sea-fish",
          name: named("سمك بحري", "Sea Fish"),
          description: named(
            "سمك بحري طازج مشوي أو مقلي — ليمون — ثوم — يُقدَّم مع أرز أو بطاطا",
            "Fresh sea fish grilled or fried — lemon — garlic — served with rice or fries",
          ),
          price: 2685,
        },
        {
          id: "sweet-chili",
          name: named("سويت تشيلي", "Sweet Chili"),
          description: named(
            "قطع دجاج بصلصة سويت تشيلي — خضار سوتيه — يُقدَّم مع أرز",
            "Chicken pieces in sweet chili sauce — sautéed vegetables — served with rice",
          ),
          price: 1070,
        },
        {
          id: "chicken-parmesan",
          name: named("تشكن بارميزان", "Chicken Parmesan"),
          description: named(
            "دجاج بانيه — صوص بندورة — جبنة موزاريلا وبارميزان — يُقدَّم مع أرز أو بطاطا",
            "Breaded chicken — tomato sauce — mozzarella and parmesan — served with rice or fries",
          ),
          price: 950,
        },
        {
          id: "baksana",
          name: named("بكسانا", "Baksana"),
          description: named(
            "دجاج — فطر — صوص كريمة — جبنة — يُقدَّم مع أرز",
            "Chicken — mushroom — cream sauce — cheese — served with rice",
          ),
          price: 930,
        },
        {
          id: "philadelphia",
          name: named("فيلاديلفيا", "Philadelphia"),
          description: named(
            "شرائح لحم — فطر — فليفلة — بصل — صوص كريمة — يُقدَّم مع أرز",
            "Beef strips — mushroom — peppers — onion — cream sauce — served with rice",
          ),
          price: 1015,
        },
        {
          id: "stroganoff-chicken",
          name: named("ستروغونوف دجاج", "Chicken Stroganoff"),
          description: named(
            "شرائح دجاج — فطر — بصل — صوص كريمة — يُقدَّم مع أرز",
            "Chicken strips — mushroom — onion — cream sauce — served with rice",
          ),
          price: 1070,
        },
      ],
    },
    {
      id: "hot-starters",
      name: named("مقبلات ساخنة", "Hot Starters"),
      image: "/images/restaurants/le-monde/Hot Starters.jpg",
      items: [
        {
          id: "french fries",
          name: named("بطاطا", "French Fries"),
          description: named(
            "أصابع بطاطا ذهبية مقلية",
            "Golden fried potato sticks",
          ),
          price: 295,
        },
        {
          id: "Spicy Potatoes",
          name: named("بطاطا حرة", "Spicy Potatoes"),
          description: named(
            "بطاطا مقلية — ثوم — فليفلة حارة — كزبرة — ليمون",
            "Fried potatoes — garlic — chili peppers — coriander — lemon",
          ),
          price: 315,
        },
        {
          id: "grilled-cheese",
          name: named("جبنة مشوية", "Grilled Cheese"),
          description: named(
            "جبنة مشوية على الفحم — زعتر — زيت زيتون",
            "Charcoal-grilled cheese — zaatar — olive oil",
          ),
          price: 360,
        },
        {
          id: "chicken liver",
          name: named("سودة", "Chicken Liver"),
          description: named(
            "سودة دجاج مقلية — ثوم — ليمون — بهارات",
            "Fried chicken liver — garlic — lemon — spices",
          ),
          price: 510,
        },
        {
          id: "chicken liver-grilled",
          name: named("سودة مشوية", "Grilled Chicken Liver"),
          description: named(
            "سودة دجاج مشوية — ثوم — ليمون — بهارات",
            "Grilled chicken liver — garlic — lemon — spices",
          ),
          price: 510,
        },
        {
          id: "sausage",
          name: named("نقانق", "Sausage"),
          description: named(
            "نقانق مشوية أو مقلية — ثوم — ليمون",
            "Grilled or fried sausage — garlic — lemon",
          ),
          price: 715,
        },
        {
          id: "mushroom-beef",
          name: named("فطر بلحمة", "Mushroom with Beef"),
          description: named(
            "فطر سوتيه — قطع لحم — ثوم — بهارات",
            "Sautéed mushrooms — beef pieces — garlic — spices",
          ),
          price: 620,
        },
        {
          id: "toschka",
          name: named("طوشكا", "Toschka"),
          description: named(
            "قطع لحم — بندورة — فليفلة — بهارات حارة",
            "Meat pieces — tomato — peppers — hot spices",
          ),
          price: 550,
        },
        {
          id: "marina",
          name: named("مارينا", "Marina"),
          description: named(
            "قطع دجاج — بندورة — فليفلة — صوص مارينا",
            "Chicken pieces — tomato — peppers — marina sauce",
          ),
          price: 550,
        },
        {
          id: "hummus-beef",
          name: named("حمص بلحمة", "Hummus with Beef"),
          description: named(
            "حمص كريمي — قطع لحم سوتيه — صنوبر — زيت زيتون",
            "Creamy hummus — sautéed beef — pine nuts — olive oil",
          ),
          price: 505,
        },
        {
          id: "hummus-shawarma",
          name: named("حمص بشاورما", "Hummus with Shawarma"),
          description: named(
            "حمص كريمي — شاورما دجاج — صنوبر — زيت زيتون",
            "Creamy hummus — chicken shawarma — pine nuts — olive oil",
          ),
          price: 505,
        },
        {
          id: "wings",
          name: named("جوانح", "Wings"),
          description: named(
            "جوانح دجاج مقلية أو مشوية — صوص حار أو ثوم",
            "Fried or grilled chicken wings — hot or garlic sauce",
          ),
          price: 390,
        },
        {
          id: "brik-cheese",
          name: named("برك بجبنة", "Cheese Brik"),
          description: named(
            "ورقة برك محشوة جبنة — مقلية ذهبية",
            "Brik pastry stuffed with cheese — golden fried",
          ),
          price: 75,
        },
        {
          id: "kibbeh-hamis",
          name: named("كبة حميص", "Fried Kibbeh"),
          description: named(
            "كبة مقلية محشوة لحم وبصل — مقرمشة من الخارج",
            "Fried kibbeh stuffed with meat and onion — crispy outside",
          ),
          price: 180,
        },
        {
          id: "chicken liver-veg",
          name: named("سودة مع خضرا", "Chicken Liver with Vegetables"),
          description: named(
            "سودة دجاج — فليفلة — بصل — ثوم — ليمون",
            "Chicken liver — peppers — onion — garlic — lemon",
          ),
          price: 510,
        },
        {
          id: "garlic-bread",
          name: named("خبز بثوم", "Garlic Bread"),
          description: named(
            "خبز محمّص — زبدة ثوم — بقدونس",
            "Toasted bread — garlic butter — parsley",
          ),
          price: 120,
        },
      ],
    },
    {
      id: "oven",
      name: named("فرن", "Oven"),
      image: "/images/restaurants/le-monde/Oven.jpg",
      items: [
        {
          id: "veg-pizza",
          name: named("بيتزا خضار", "Vegetable Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — فطر — فليفلة — زيتون — ذرة",
            "Dough — tomato sauce — mozzarella — mushroom — peppers — olives — corn",
          ),
          price: 790,
        },
        {
          id: "four seasons pizza",
          name: named("بيتزا فصول", "Four Seasons Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — أربعة أقسام من الإضافات المتنوعة",
            "Dough — tomato sauce — mozzarella — four sections of mixed toppings",
          ),
          price: 895,
        },
        {
          id: "meat-pizza",
          name: named("بيتزا لحومات", "Meat Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — لحوم مشكلة",
            "Dough — tomato sauce — mozzarella — assorted meats",
          ),
          price: 895,
        },
        {
          id: "italian-pizza",
          name: named("بيتزا طلياني", "Italian Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — ببروني — زيتون — فطر",
            "Dough — tomato sauce — mozzarella — pepperoni — olives — mushroom",
          ),
          price: 895,
        },
        {
          id: "sujuk-pizza",
          name: named("بيتزا سجق", "Sujuk Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — سجق",
            "Dough — tomato sauce — mozzarella — sujuk",
          ),
          price: 895,
        },
        {
          id: "pepperoni-pizza",
          name: named("بيتزا ببروني", "Pepperoni Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — ببروني",
            "Dough — tomato sauce — mozzarella — pepperoni",
          ),
          price: 895,
        },
        {
          id: "salami-pizza",
          name: named("بيتزا سلامي", "Salami Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — سلامي",
            "Dough — tomato sauce — mozzarella — salami",
          ),
          price: 895,
        },
        {
          id: "rocca-pizza",
          name: named("بيتزا روكا", "Rocca Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — جرجير — جبنة فيتا",
            "Dough — tomato sauce — mozzarella — arugula — feta",
          ),
          price: 790,
        },
        {
          id: "turkey-pizza",
          name: named("بيتزا حبش", "Turkey Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — شرائح حبش",
            "Dough — tomato sauce — mozzarella — turkey slices",
          ),
          price: 895,
        },
        {
          id: "bbq-chicken-pizza",
          name: named("بيتزا دجاج باربيكيو", "BBQ Chicken Pizza"),
          description: named(
            "عجينة — صوص باربيكيو — موزاريلا — دجاج — بصل",
            "Dough — BBQ sauce — mozzarella — chicken — onion",
          ),
          price: 895,
        },
        {
          id: "margherita-pizza",
          name: named("بيتزا مارغريتا", "Margherita Pizza"),
          description: named(
            "عجينة — صوص بندورة — موزاريلا — ريحان",
            "Dough — tomato sauce — mozzarella — basil",
          ),
          price: 685,
        },
      ],
    },
    {
      id: "manakish",
      name: named("مناقيش", "Manakish"),
      image: "/images/restaurants/le-monde/Manakish.jpg",
      items: [
        {
          id: "zaatar-manoushe",
          name: named("منقوشة زعتر", "Zaatar Manoushe"),
          description: named(
            "عجينة طازجة — زعتر — زيت زيتون",
            "Fresh dough — zaatar — olive oil",
          ),
          price: 345,
        },
        {
          id: "cheese-manoushe",
          name: named("منقوشة جبنة", "Cheese Manoushe"),
          description: named(
            "عجينة طازجة — جبنة عكاوي أو مشللة",
            "Fresh dough — akkawi or string cheese",
          ),
          price: 415,
        },
        {
          id: "cheese-spicy-manoushe",
          name: named("منقوشة جبنة وحر", "Cheese & Chili Manoushe"),
          description: named(
            "عجينة طازجة — جبنة — فليفلة حارة",
            "Fresh dough — cheese — hot peppers",
          ),
          price: 480,
        },
        {
          id: "muhammara-manoushe",
          name: named("منقوشة محمرة", "Muhammara Manoushe"),
          description: named(
            "عجينة طازجة — محمرة — جوز",
            "Fresh dough — muhammara — walnuts",
          ),
          price: 345,
        },
        {
          id: "four seasons-manoushe",
          name: named("منقوشة فصول", "Four Seasons Manoushe"),
          description: named(
            "عجينة طازجة — جبنة — زعتر — محمرة — لحمة",
            "Fresh dough — cheese — zaatar — muhammara — meat",
          ),
          price: 480,
        },
      ],
    },
    {
      id: "sandwiches",
      name: named("سندويشات", "Sandwiches"),
      image: "/images/restaurants/le-monde/Sandwiches.jpg",
      items: [
        {
          id: "escalope-sandwich",
          name: named("اسكالوب", "Escalope"),
          description: named(
            "خبزة طرية — قطع دجاج مقرمش — مايونيز — خس",
            "Soft bun — crispy chicken — mayonnaise — lettuce",
          ),
          price: 510,
        },
        {
          id: "chicken-shawarma-plain",
          name: named("شاورما دجاج عادي", "Chicken Shawarma"),
          description: named(
            "خبز صاج — شاورما دجاج — مخلل — ثوم",
            "Saj bread — chicken shawarma — pickle — garlic",
          ),
          price: 320,
        },
        {
          id: "chicken-shawarma-double",
          name: named("شاورما دجاج دبل", "Double Chicken Shawarma"),
          description: named(
            "خبز صاج — كمية مضاعفة من شاورما الدجاج — مخلل — ثوم",
            "Saj bread — double chicken shawarma — pickle — garlic",
          ),
          price: 470,
        },
        {
          id: "beef-shawarma-plain",
          name: named("شاورما لحمة عادي", "Beef Shawarma"),
          description: named(
            "خبز صاج — شاورما لحمة — مخلل — طحينة",
            "Saj bread — beef shawarma — pickle — tahini",
          ),
          price: null,
        },
        {
          id: "fajita-chicken",
          name: named("فاهيتا دجاج", "Chicken Fajita"),
          description: named(
            "خبزة طرية — دجاج — بصل — فليفلة — ذرة — موزاريلا",
            "Soft bun — chicken — onion — peppers — corn — mozzarella",
          ),
          price: 570,
        },
        {
          id: "francesco",
          name: named("فرانشيسكو", "Francesco"),
          description: named(
            "خبزة طرية — دجاج — بصل — فطر — ذرة — موزاريلا — مايونيز",
            "Soft bun — chicken — onion — mushroom — corn — mozzarella — mayonnaise",
          ),
          price: 570,
        },
        {
          id: "crispy-sandwich",
          name: named("كريسبي", "Crispy"),
          description: named(
            "قطع دجاج مقرمش — خس — مايونيز — مخلل",
            "Crispy chicken — lettuce — mayonnaise — pickle",
          ),
          price: 510,
        },
        {
          id: "shish-sandwich",
          name: named("شيش", "Shish"),
          description: named(
            "خبزة تورتيا — قطع دجاج مشوية — كريم ثوم — مخلل",
            "Tortilla — grilled chicken — garlic cream — pickle",
          ),
          price: 510,
        },
        {
          id: "caesar-sandwich",
          name: named("سيزر", "Caesar"),
          description: named(
            "خبزة طرية — دجاج — خس — صوص سيزر — بارميزان",
            "Soft bun — chicken — lettuce — Caesar dressing — parmesan",
          ),
          price: 510,
        },
      ],
    },
  ],
};
