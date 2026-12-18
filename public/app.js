const $ = (s) => document.querySelector(s),
  icon = (n) =>
    `<svg class="icon" aria-hidden="true"><use href="i.svg#${n}"/></svg>`,
  esc = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
const stores = [
  ["Publix", "#087942"],
  ["Sprouts", "#417420"],
  ["Whole Foods", "#00674b"],
  ["Trader Joe’s", "#b42a25"],
  ["Kroger", "#0754a5"],
  ["ALDI", "#005192"],
  ["Safeway", "#bf1627"],
];
const departments = [
  "Bakery",
  "Meat",
  "Dairy",
  "Produce",
  "Pantry",
  "Snacks",
  "Drinks",
  "Frozen",
  "Household",
  "Deli",
  "Seafood",
  "Prepared foods",
  "Bulk",
  "Wellness",
  "Alcohol",
];
const marks = [
  "croissant",
  "beef",
  "milk",
  "apple",
  "wheat",
  "cookie",
  "cup-soda",
  "snowflake",
  "spray-can",
  "shopping-basket",
  "store",
  "shopping-cart",
  "wheat",
  "store",
  "cup-soda",
];
const rules = [
  [7, "🍦ice cream|🧊frozen,popsicle,sorbet,gelato,ice cubes"],
  [
    11,
    "🍱rotisserie,prepared foods,prepared meals,hot bar,sushi,ready meal,salad bar",
  ],
  [12, "🥜bulk,loose nuts"],
  [
    13,
    "💊vitamin,multivitamin,supplement,probiotic,fish oil,protein powder,magnesium,melatonin",
  ],
  [
    9,
    "🥪deli,hummus,cold cuts,lunch meat,sliced turkey,sliced ham,salami,prosciutto,pastrami",
  ],
  [4, "🫙wine vinegar,cooking wine,fish sauce,canned tuna,olive oil"],
  [6, "🧃ginger beer,root beer,non-alcoholic"],
  [
    14,
    "🍷wine,beer,lager,prosecco,champagne,vodka,whiskey,whisky,tequila,hard seltzer,bourbon,merlot,chardonnay",
  ],
  [
    10,
    "🐟seafood,fish,salmon,shrimp,prawns,tuna,tilapia,scallop,lobster,oyster,crab,halibut,cod",
  ],
  [
    8,
    "🧻paper,tissue,toilet|🧼soap,shampoo,detergent,toothbrush,toothpaste,bleach,trash,cleaner,sponge,diaper,foil,pet food,dog food,cat food",
  ],
  [
    4,
    "🥜peanut butter,nut butter|🫙sauce,oil,vinegar,jam,canned,broth,honey,syrup,salsa",
  ],
  [
    6,
    "💧water,seltzer|🧃juice,soda,cola,lemonade,kombucha|☕coffee,tea|🍷wine,beer",
  ],
  [
    2,
    "🥛milk,cream,kefir|🥚egg|🧀cheese,cheddar,mozzarella|🧈butter|🥣yogurt,yoghurt",
  ],
  [
    0,
    "🍞bread,sourdough,loaf,toast,bun,roll|🥖baguette|🥯bagel|🥐croissant,pastry,muffin,cake,donut,tortilla",
  ],
  [
    1,
    "🍗chicken,turkey,poultry|🥩meat,steak,pork,beef,lamb,ham|🥓bacon,sausage|🐟fish,tuna,salmon,shrimp",
  ],
  [
    5,
    "🍪cookie,biscuit|🍫chocolate,candy|🍿popcorn|🥨chip,cracker,pretzel,snack,nuts,almonds",
  ],
  [
    4,
    "🍝pasta,spaghetti,noodle,penne|🍚rice,flour,sugar,salt,cereal,oatmeal,oats,spice,peppercorn,baking,beans,lentil,quinoa",
  ],
  [
    3,
    "🍌banana|🥑avocado|🍎apple|🍓strawberr|🫐berr,blueberr,raspberr|🍇grape|🍊orange|🍋lemon,lime|🍅tomato|🥦broccoli|🥕carrot|🥔potato|🧅onion|🥬lettuce,kale,spinach,salad,greens,cabbage,herb,cilantro,basil|🥒cucumber,zucchini|🫑pepper|🧄garlic|🍄mushroom|🍑fruit,vegetable,pear,peach,mango,melon,pineapple,corn,celery,kiwi",
  ],
];
// Related shelf families, in suggested shopping order. Not physical aisle claims.
const clusters = [
  [
    "Pasta & sauces",
    "🍝",
    "Pasta · Italian foods",
    "pasta|spaghetti|penne|fusilli|macaroni|rigatoni|farfalle|linguine|fettuccine|orzo|lasagna|tagliatelle|rotini|marinara|pesto|alfredo|bolognese|mac and cheese|mac & cheese|tomato sauce|ravioli|tortellini|gnocchi|noodle",
  ],
  [
    "Canned goods",
    "🥫",
    "Canned vegetables · Beans",
    "corn|sweetcorn|canned vegetables|canned peas|canned carrots|canned mushrooms|canned potatoes|canned green beans|black beans|pinto beans|kidney beans|baked beans|refried beans|white beans|chickpeas|garbanzo|cannellini|canned beans|beans|crushed tomatoes|diced tomatoes|canned tomatoes|whole peeled tomatoes|tomato paste|artichoke hearts|canned pumpkin",
  ],
  [
    "Rice & grains",
    "🍚",
    "Rice · Grains · Dry beans",
    "rice|basmati|quinoa|couscous|barley|bulgur|farro|polenta|lentils|split peas|millet|dried beans|wild rice",
  ],
  [
    "Soups & broth",
    "🍲",
    "Soup · Stock · Broth",
    "soup|broth|stock|bouillon|chowder|bisque|canned chili",
  ],
  [
    "Canned fish & meat",
    "🐟",
    "Canned seafood · Tuna",
    "canned tuna|tinned fish|sardines|canned salmon|canned chicken|spam|anchovies|tuna cans",
  ],
  [
    "International",
    "🍜",
    "Asian foods · Latin foods",
    "ramen|udon|soba|rice noodles|soy sauce|tamari|fish sauce|teriyaki|sriracha|coconut milk|curry paste|miso paste|taco shells|taco seasoning|enchilada sauce|salsa|nori|hoisin|gochujang",
  ],
  [
    "Oils & dressings",
    "🫒",
    "Cooking oils · Vinegar · Dressings",
    "oil|vinegar|vinaigrette|dressing|ranch|balsamic|cooking spray",
  ],
  [
    "Condiments",
    "🍯",
    "Ketchup · Mustard · Pickles",
    "ketchup|mustard|mayonnaise|mayo|barbecue sauce|bbq sauce|hot sauce|pickles|olives|relish|capers|worcestershire|aioli",
  ],
  [
    "Herbs & spices",
    "🧂",
    "Spices · Seasonings",
    "salt|black pepper|ground pepper|peppercorn|cinnamon|paprika|cumin|nutmeg|garlic powder|onion powder|chili powder|turmeric|oregano|seasoning|dried herbs|spice|bay leaves|cayenne|pepper flakes",
  ],
  [
    "Baking",
    "🧁",
    "Flour · Sugar · Baking supplies",
    "flour|sugar|baking|yeast|cake mix|brownie mix|frosting|vanilla extract|chocolate chips|cocoa powder|cornstarch|corn starch|cornmeal|corn meal|corn syrup|molasses|evaporated milk|condensed milk|breadcrumbs|panko",
  ],
  [
    "Breakfast",
    "🥣",
    "Cereal · Oatmeal · Pancakes",
    "cereal|granola|oats|oatmeal|muesli|corn flakes|cornflakes|pancake mix|maple syrup|grits|cheerios",
  ],
  [
    "Spreads & fruit",
    "🥜",
    "Nut butter · Jam · Canned fruit",
    "peanut butter|nut butter|almond butter|cashew butter|tahini|jam|jelly|marmalade|honey|nutella|applesauce|canned pineapple|canned peaches|fruit cups",
  ],
  [
    "Coffee & tea",
    "☕",
    "Coffee · Tea · Cocoa",
    "coffee|espresso|tea|matcha|hot chocolate|k cups|k-cups",
  ],
  [
    "Chips & crackers",
    "🥨",
    "Chips · Popcorn · Crackers",
    "chip|cracker|popcorn|pretzel|cheetos|doritos|puffs|rice cakes|tortilla chips",
  ],
  [
    "Bars & nuts",
    "🥜",
    "Snack bars · Nuts · Dried fruit",
    "granola bar|protein bar|energy bar|trail mix|almonds|peanuts|cashews|nuts|walnuts|pecans|pistachios|raisins|dried fruit|dried mango|dates|jerky",
  ],
  [
    "Cookies & candy",
    "🍪",
    "Cookies · Chocolate · Candy",
    "cookie|candy|chocolate|marshmallow|gummies|oreos|biscuits",
  ],
  [
    "Water & soda",
    "💧",
    "Water · Sparkling drinks · Soda",
    "water|seltzer|soda|cola|coke|sprite|pepsi|ginger ale|tonic|root beer|ginger beer|sparkling water|sports drink",
  ],
  [
    "Juice & drinks",
    "🧃",
    "Juice · Fruit drinks",
    "juice|lemonade|fruit punch|sports drinks",
  ],
  [
    "Baby care",
    "🍼",
    "Baby food · Diapers",
    "baby food|diaper|baby wipes|infant formula|baby formula",
  ],
  [
    "Pet supplies",
    "🐾",
    "Pet food · Cat litter",
    "dog food|cat food|pet food|cat litter|dog treats|cat treats|kibble",
  ],
  [
    "Paper & storage",
    "🧻",
    "Paper goods · Food storage",
    "toilet paper|tissue|paper towel|napkin|foil|parchment|plastic wrap|trash bags|ziplock|ziploc|sandwich bags|paper plates",
  ],
  [
    "Cleaning & laundry",
    "🧽",
    "Laundry · Dish soap · Cleaners",
    "dish soap|dishwasher|laundry|detergent|bleach|cleaner|sponge|dryer sheets|disinfectant|fabric softener",
  ],
  [
    "Personal care",
    "🧴",
    "Bath · Hair · Dental care",
    "shampoo|conditioner|body wash|soap|toothbrush|toothpaste|deodorant|lotion|sunscreen|razor|floss|mouthwash|tampon|pads",
  ],
  [
    "Plant proteins",
    "🌱",
    "Refrigerated · Plant-based foods",
    "tofu|tempeh|seitan|plant based meat|vegan sausage|vegan cheese",
  ],
  [
    "Chilled pasta",
    "🍝",
    "Refrigerated pasta · Deli",
    "fresh pasta|fresh ravioli|fresh tortellini|refrigerated pasta|chilled pasta",
  ],
];
const base = departments.length;
clusters.forEach(([name]) => {
  departments.push(name);
  marks.push("shopping-basket");
});
const matchers = clusters
  .flatMap(([, emoji, , phrases], i) =>
    phrases.split("|").map((word) => ({
      regex: new RegExp("\\b" + word + "(?:s|es)?\\b", "i"),
      length: word.length,
      d: i + base,
      emoji,
    })),
  )
  .sort((a, b) => b.length - a.length);
function recognize(name) {
  const t = name.toLowerCase().replaceAll("-", " ");
  if (/\b(coffee beans|espresso beans)\b/.test(t))
    return { d: base + 12, emoji: "☕" };
  if (/\b(corn chips|tortilla chips)\b/.test(t))
    return { d: base + 13, emoji: "🥨" };
  if (/\b(frozen|ice cream|gelato|popsicle|sorbet)\b/.test(t))
    return { d: 7, emoji: t.includes("corn") ? "🌽" : "🧊" };
  if (
    /\b(fresh (sweet )?corn|corn (on the cob|cobs?|ears?)|ears? of (sweet )?corn|corn on cob)\b/.test(
      t,
    )
  )
    return { d: 3, emoji: "🌽" };
  if (/\b(corn tortillas?|corn bread|cornbread)\b/.test(t))
    return { d: 0, emoji: "🫓" };
  if (
    /\b(green beans|green onions|fresh basil|fresh oregano|fresh herbs|sugar snap peas|sweet peas|snap peas|peppers|peas)\b/.test(
      t,
    ) &&
    !/(canned|tinned|dried|split)/.test(t)
  )
    return { d: 3, emoji: "🫛" };
  if (/\b(dry|dried) (\w+ )?(beans|chickpeas|lentils)\b/.test(t))
    return { d: base + 2, emoji: "🫘" };
  if (
    /\b(bulk|vitamins?|fish oil|protein powder|rotisserie|sushi|deli|pasta salad|cold cuts|coffee creamer|cream cheese|peanut butter cups|wine|beer)\b/.test(
      t,
    ) &&
    !/(ginger beer|root beer|vinegar|cooking wine)/.test(t)
  ) {
    if (t.includes("pasta salad")) return { d: 9, emoji: "🥗" };
    if (t.includes("creamer")) return { d: 2, emoji: "🥛" };
    if (t.includes("butter cups")) return { d: base + 15, emoji: "🍫" };
    return null;
  }
  const match = matchers.find((x) => x.regex.test(t));
  if (match) return { d: match.d, emoji: match.emoji };
  return null;
}
function identify(name) {
  const known = recognize(name);
  if (known) return known;
  if (/^(fresh |sweet )?corn( on the cob)?$/i.test(name))
    return { d: 3, emoji: "🌽" };
  if (
    /\b(?:can|cans|canned|tinned)\b/i.test(name) &&
    !/(soda|beer|cola|seltzer|sparkling)/i.test(name)
  )
    return { d: 4, emoji: "🥫" };
  for (const [d, group] of rules)
    for (const rule of group.split("|")) {
      let [emoji, ...keys] = Array.from(rule);
      if (
        keys
          .join("")
          .split(",")
          .some((k) =>
            new RegExp(
              "\\b" + k + (k.endsWith("berr") ? "" : "(?:s|es)?\\b"),
              "i",
            ).test(name),
          )
      )
        return { d, emoji };
    }
  return { d: -1, emoji: "🛍️" };
}
const sample = `3x bananas
2 avocados
Whole milk
Sourdough bread
Chicken breast
6 eggs
Frozen peas
Baby spinach
Dry pasta x2
Marinara sauce
Corn
Black beans`;
function parse(raw) {
  return raw
    .split(/[,;\n]/)
    .map((x) =>
      x
        .trim()
        .replace(/^(?:[-*•]|\d+[.)])\s+/, "")
        .replace(/^\[ \]\s*/, ""),
    )
    .filter(Boolean)
    .map((line) => {
      const hint = line.match(
        /\s*(?:[-–—@(]\s*)?aisle\s*#?\s*([1-9]\d{0,2})\)?\s*$/i,
      );
      const explicit = hint && hint.index > 0 ? Number(hint[1]) : null;
      if (explicit) line = line.slice(0, hint.index).trim();
      const pre = line.match(
          /^(\d+(?:\.\d+)?(?:\/\d+)?)(?:\s*[x×]\s*|\s+)(.+)$/i,
        ),
        post = line.match(/^(.+?)\s*[x×]\s*(\d+)$/i);
      let name = line,
        qty = "";
      if (pre) {
        name = pre[2];
        qty = pre[1] + "×";
        const unit = name.match(
          /^(lbs?|kg|oz|g|ml|l|liters?|pounds?|dozen|packs?|bags?|bottles?|cans?|box(?:es)?|bunch(?:es)?|cartons?)\s+(?:of\s+)?(.+)$/i,
        );
        if (unit) {
          name = unit[2];
          qty = pre[1] + " " + unit[1];
        }
      } else if (post) {
        name = post[1];
        qty = post[2] + "×";
      } else if (/^(?:\d+\.?\d*)(?:kg|lbs?|oz|ml|g|l)\s+/i.test(line)) {
        qty = line.split(/\s/)[0];
        name = line.slice(qty.length).trim();
      }
      if (/\bcans?$/i.test(qty)) name = "Canned " + name;
      name = name.replace(/^(?:a )?cans? (?:of )?/i, "Canned ");
      const info = identify(name);
      if (explicit && info.d < 0) info.d = 4;
      return { name, qty, ...info, explicit, done: false };
    });
}
const bag = `<svg class="bag" viewBox="0 0 160 154" aria-hidden="true"><ellipse cx="87" cy="143" rx="61" ry="6" fill="#dbe6cd"/><path d="M8 115Q52 120 27 83T53 32" fill="none" stroke="#40956a" stroke-width="2" stroke-dasharray="4 6"/><circle cx="9" cy="115" r="5" fill="#16805b"/><g transform="rotate(6 90 90)"><path d="M45 65L67 51H144L122 67" fill="#ab622f"/><g transform="rotate(-28 65 55)"><rect x="49" y="10" width="29" height="95" rx="15" fill="#efa441"/><path d="M51 26l13 8m-13 8 13 8m-13 8 13 8" stroke="#ffda89" stroke-width="6" stroke-linecap="round"/></g><path d="M100 73Q92 32 110 15Q120 31 111 49Q132 18 148 26Q147 51 106 75" fill="#408742"/><path d="M90 73Q74 12 98 4Q110 37 98 66M107 72Q129 39 153 45Q135 74 111 80" fill="#9cc64b"/><circle cx="89" cy="60" r="20" fill="#ff6446"/><path d="M85 44Q84 30 73 31Q74 43 85 44" fill="#315d26"/><path d="M41 64H124L118 140H51Z" fill="#f6c074"/><path d="M124 64L144 53L136 127L118 140" fill="#d99851"/><path d="M65 79Q65 114 84 114T104 79" fill="none" stroke="#915322" stroke-width="5" stroke-linecap="round"/></g></svg>`;
// Illustrative first-person view with perspective shelving and animated floor markers.
function scene(d) {
  let side = "";
  const colors =
    d === 3
      ? ["#91b74e", "#f2b24e", "#74ac78", "#eb8a61", "#acd272", "#428566"]
      : d === 2 || d === 7
        ? ["#a6cee2", "#faefdb", "#7b9edf", "#86c9b6", "#fdf6ed", "#b0cdeb"]
        : ["#ec955e", "#ffd98a", "#e1eabe", "#86c89c", "#ebc1a5", "#8ab5ba"];
  for (let row = 0; row < 3; row++) {
    const y = 34 + row * 60,
      far = 82 + row * 13;
    for (let i = 0; i < 12; i++) {
      let a = 1 - Math.pow(1 - i / 12, 2),
        b = 1 - Math.pow(1 - (i + 1) / 12, 2),
        w = (b - a) * 116,
        h = (40 + ((i * 3 + row) % 5) * 3) * (1 - a * 0.8),
        x = a * 116,
        z = y + (far - y) * a;
      side += `<g transform="translate(${x} ${z}) skewY(${(Math.atan2(far - y, 116) * 180) / Math.PI})"><rect width="${w * 0.89}" y="${-h}" height="${h}" rx="${w * 0.2}" fill="${colors[(i + row * 2) % 6]}"/><rect width="${w * 0.89}" y="${-h * 0.65}" height="${h * 0.32}" fill="white" opacity=".45"/></g>`;
    }
    side += `<path d="M0 ${y}L116 ${far}v3L0 ${y + 11}" fill="#f7f7e8"/><path d="M0 ${y + 11}L116 ${far + 3}v2L0 ${y + 16}" fill="#99b3a6"/>`;
  }
  return `<div class="world"><svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 360 204" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b9dacf"/><stop offset=".55" stop-color="#fffce9"/><stop offset="1" stop-color="#c4d9ce"/></linearGradient></defs><rect width="360" height="204" fill="url(#sky)"/><path d="M68 0L145 87M292 0L215 87" stroke="white" stroke-width="7" opacity=".8"/><path d="M0 0L116 58V118L0 184M360 0L244 58V118L360 184" fill="#60847d"/>${side}<g transform="translate(360 0) scale(-1 1)">${side}</g><path d="M180 112L85 204M180 112L275 204M26 164H334M79 134H281" opacity=".5" stroke="white" stroke-width="2"/><path d="M136 0V42M224 0V42" stroke="#59786a" stroke-width="2"/>${[0, 1, 2].map((i) => `<path class="arrow" style="animation-delay:${0.22 * (2 - i)}s" transform="translate(180 ${130 + i * 25}) scale(${0.52 + i * 0.25})" d="M-33 6L0 -8 33 6 33 16 0 3 -33 16Z" fill="var(--brand)"/>`).join("")}</svg><div class="sign">${icon(marks[d] || "shopping-cart")} ${title(d)}</div></div>`;
}
const main = $("main"),
  dialog = $("dialog"),
  header = $("header");
let trip = {
    shop: null,
    raw: "",
    items: [],
    order: [],
    stopsVersion: 2,
    page: "home",
    current: null,
  },
  timer;
try {
  trip = JSON.parse(localStorage.getItem("aislewise2")) || trip;
} catch {}
function save() {
  try {
    localStorage.setItem("aislewise2", JSON.stringify(trip));
  } catch {}
}
const button = (act, label, cls = "primary") =>
    `<button data-act="${act}" class="${cls}" ${cls === "locate" ? 'aria-label="Edit section or aisle"' : ""}>${label}</button>`,
  count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const brands = [
  "Publix",
  "<em>Sprouts</em>",
  "WHOLE<br>FOODS",
  "TRADER JOE’S",
  "Kroger",
  "ALDI",
  "<span>S</span> Safeway",
];
function wordmark(i) {
  return `<span class="brand b${i}" style="--c:${stores[i][1]}">${brands[i]}</span>`;
}
// Departments use IDs below 100. Known numeric aisles are stops in their own right.
const stop = (x) => (x.aisle ? 100 + Number(x.aisle) : x.d);
const title = (d) => (d > 100 ? "Aisle " + (d - 100) : departments[d]);
const pending = (d) =>
    trip.items.some((x) => stop(x) === d && !x.done && !x.skipped),
  remaining = () => trip.order.filter(pending),
  done = () => trip.items.filter((x) => x.done).length;
function route() {
  const numbers = [
    ...new Set(trip.items.map(stop).filter((n) => n > 100)),
  ].sort((a, b) => a - b);
  const fresh =
    trip.shop === 0
      ? [0, 9, 3, 11, 1, 10]
      : trip.shop === 4
        ? [0, 9, 11, 3, 1, 10]
        : [3, 0, 9, 11, 1, 10];
  return {
    order: [
      ...fresh,
      ...numbers,
      ...clusters.slice(0, 23).map((_, i) => base + i),
      4,
      5,
      12,
      6,
      14,
      13,
      8,
      base + 23,
      base + 24,
      2,
      7,
    ].filter((n) => trip.items.some((x) => stop(x) === n)),
  };
}
const key = () =>
  "aw-aisles:" +
  trip.shop +
  ":" +
  (trip.address || "")
    .trim()
    .toLowerCase()
    .replace(/[,.]/g, "")
    .replace(/\s+/g, " ");
const product = (x) =>
  x.name
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^corn$/, "canned corn");
function loadAisles() {
  let db = {};
  try {
    db = JSON.parse(localStorage.getItem(key())) || {};
  } catch {}
  for (const x of trip.items) {
    let a = db[product(x)];
    x.aisle =
      x.explicit || (Number.isInteger(a) && a > 0 && a <= 999 ? a : null);
  }
}
function remember() {
  if (!trip.address) return;
  try {
    const db = new Map(
      Object.entries(JSON.parse(localStorage.getItem(key())) || {}),
    );
    for (const x of trip.items) if (x.aisle) db.set(product(x), x.aisle);
    localStorage.setItem(key(), JSON.stringify(Object.fromEntries(db)));
  } catch {}
}
function saveAisle(i, a, d) {
  const x = trip.items[i];
  for (const y of trip.items)
    if (product(y) === product(x)) {
      y.d = d;
      y.aisle = a;
      delete y.explicit;
    }
  if (trip.address) {
    try {
      let db = new Map(
        Object.entries(JSON.parse(localStorage.getItem(key())) || {}),
      );
      if (a) db.set(product(x), a);
      else db.delete(product(x));
      localStorage.setItem(key(), JSON.stringify(Object.fromEntries(db)));
    } catch {}
  }
  trip.order = route().order;
  if (trip.page === "shop" && !trip.order.includes(trip.current))
    trip.current = stop(x);
  go(trip.page);
}
function addressForm() {
  sheet(
    "Your store",
    `<p>Enter a store address or nickname to remember aisle numbers here. Saved on this device, not looked up online.</p><form id="branch"><input maxlength="140" placeholder="e.g. Whole Foods on Main St" aria-label="Store address" autocomplete="off" required>${button("saveBranch", "Use this store")}</form>${trip.address ? button("clearBranch", "Forget this store and its aisles", "link center") : ""}`,
  );
  const input = $("#branch input");
  input.value = trip.address || "";
  input.focus();
  $("#branch").onsubmit = (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    setBranch(input.value.trim());
  };
}
function setBranch(name) {
  const before = trip.address;
  trip.address = name;
  try {
    if (name) localStorage.setItem("aw-last:" + trip.shop, name);
    else localStorage.removeItem("aw-last:" + trip.shop);
  } catch {}
  if (!before && name) {
    const unsaved = trip.items.map((x) => x.aisle);
    loadAisles();
    trip.items.forEach((x, i) => {
      if (unsaved[i] && !x.aisle) x.aisle = unsaved[i];
    });
  } else loadAisles();
  remember();
  trip.order = route().order;
  if (trip.page === "shop" && !trip.order.includes(trip.current))
    trip.current = remaining()[0] ?? trip.order[0];
  go(trip.page);
}
function editStop(i) {
  const x = trip.items[i];
  sheet(
    "Where is it?",
    `<p>${x.emoji} ${esc(x.name)}</p><form id="location"><label>Section<select>${departments.map((s, k) => `<option value="${k}" ${k === x.d ? "selected" : ""}>${s}</option>`).join("")}</select></label><label>Aisle number · optional<input id="aisle" type="text" inputmode="numeric" pattern="[1-9][0-9]{0,2}" maxlength="3" placeholder="e.g. 7" value="${x.aisle || ""}"></label><p>${trip.address ? "Remembered for " + esc(trip.address) + "." : "For this trip only. Add a store to remember aisles."} Clear the number to use the section instead.</p>${button("confirm", "Save location")}</form>`,
  );
  $("#location").onsubmit = (e) => {
    e.preventDefault();
    saveAisle(
      i,
      Number($("#aisle").value) || null,
      +$("#location select").value,
    );
  };
}
const emojis = [
  "🥖",
  "🥩",
  "🥛",
  "🥑",
  "🥫",
  "🥨",
  "🧃",
  "🧊",
  "🧼",
  "🥪",
  "🐟",
  "🍱",
  "🥜",
  "💊",
  "🍷",
];
emojis.push(...clusters.map((x) => x[1]));
function trail(active = false) {
  return `<div class="trail">${trip.order
    .map((d, i) => {
      const group = trip.items.filter((x) => stop(x) === d),
        n = group.filter((x) => !x.done && !x.skipped).length;
      return button(
        (active ? "jump:" : "peek:") + d,
        `<span class="bubble tone${d % 5}">${emojis[d] || "🛒"}<b>${!n ? (group.some((x) => x.skipped) ? "–" : "✓") : i + 1}</b></span><span class="stopcopy"><strong>${title(d)}</strong><small>${active && d === trip.current ? "Here now · " : ""}${n ? count(n, "item") + (active ? " left" : "") : group.some((x) => x.skipped) ? "Skipped" : "Picked"}</small></span><span class="fruit">${group
          .slice(0, 3)
          .map((x) => x.emoji)
          .join(
            "",
          )}${group.length > 3 ? " +" + (group.length - 3) : ""}</span>${icon("chevron-down")}`,
        "stoprow" + (active && trip.current === d ? " now" : ""),
      );
    })
    .join("")}<div class="end">${icon("shopping-cart")} Checkout</div></div>`;
}
const storeLink = () =>
  button(
    "address",
    icon("map-pin") +
      `<span>${trip.address ? esc(trip.address) : "Add your store to remember aisles"}</span>`,
    "address",
  );
function nearby(d) {
  const families = [
    [15, 16, 17, 18, 19, 20],
    [21, 22, 23, 24],
    [25, 26, 27],
    [28, 29, 30],
    [31, 32],
    [35, 36],
    [38, 39, 2],
  ];
  const related = families.find((g) => g.includes(d));
  const next = remaining().find((n) => n !== d && related?.includes(n));
  if (next == null) return "";
  return button(
    "peek:" + next,
    `<span>${emojis[next]}</span><span>If you spot ${title(next).toLowerCase()}<strong>${trip.items
      .filter((x) => stop(x) === next && !x.done && !x.skipped)
      .slice(0, 3)
      .map((x) => esc(x.name))
      .join(" · ")}</strong></span>${icon("chevron-down")}`,
    "nearby",
  );
}
function briefing() {
  return `<div class="eyebrow">Step 3 of 3 · ${count(trip.order.length, "stop")}</div><h1>Ready?</h1><p>We grouped your list by common aisle signs. Tap a stop to see what’s there.</p>${trail()}<div class="startbar">${button("start", "Start shopping " + icon("arrow-right"))}</div>`;
}
function go(page) {
  clearTimeout(timer);
  dialog.close();
  trip.page = page;
  save();
  window.scrollTo(0, 0);
  paint();
  main.getAnimations().forEach((a) => a.cancel());
  main.animate(
    [
      { transform: "translateY(10px)", opacity: 0.25 },
      { transform: "none", opacity: 1 },
    ],
    {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 320,
      easing: "ease-out",
    },
  );
  main.focus({ preventScroll: true });
}
const homeMarkup = main.innerHTML;
main.tabIndex = -1;
function paint() {
  const { page, shop, items, order, current } = trip,
    home = page === "home",
    active = page === "shop" || page === "finish",
    n = items.length;
  document.body.dataset.page = page;
  document.body.style.setProperty(
    "--brand",
    home ? "#106744" : stores[shop][1],
  );
  header.innerHTML = `${home || active ? `<div class="identity">${icon("route")}Aislewise</div>` : button("back", icon("arrow-right") + " Back", "back")}${active ? button("list", icon("list-checks") + " Full list", "pill") : home ? button("help", icon("circle-help") + " How it works", "help") : wordmark(shop)}`;
  if (home) {
    main.innerHTML = homeMarkup;
    return;
  }
  if (page === "paste") {
    main.innerHTML = `<div class="eyebrow">Step 2 of 3</div><h1>Paste your list<span>.</span></h1><p>Paste or drop a list here. Separate groceries with commas or new lines.</p><textarea aria-label="Grocery list" placeholder="3x bananas&#10;2 avocados&#10;1 lb chicken breast&#10;Milk" maxlength="12000"></textarea><div class="between">${button("sample", icon("clipboard-list") + " Try a sample list", "link")}<small id="total"></small></div>${button("calculate", "Plan my route " + icon("arrow-right"))}`;
    let area = $("textarea");
    area.value = trip.raw;
    area.ondragover = (e) => {
      e.preventDefault();
      area.classList.add("dragging");
    };
    area.ondragleave = () => area.classList.remove("dragging");
    area.ondrop = async (e) => {
      e.preventDefault();
      area.classList.remove("dragging");
      const file = e.dataTransfer.files[0];
      let text = e.dataTransfer.getData("text/plain");
      if (file) {
        if (!/\.txt$/i.test(file.name) || file.size > 48000)
          return sheet(
            "Drop a text list",
            "<p>Use a .txt file of up to 12,000 characters, or paste your groceries.</p>",
          );
        try {
          text = await file.text();
        } catch {
          return sheet("Could not open list", "<p>Paste the text instead.</p>");
        }
      }
      if (!area.isConnected || !text.trim()) return;
      const next = [area.value.trim(), text.trim()].filter(Boolean).join("\n");
      if (next.length > area.maxLength)
        return sheet("List too long", "<p>Use up to 12,000 characters.</p>");
      area.value = next;
      area.oninput();
    };
    area.oninput = () => {
      trip.raw = area.value;
      save();
      let size = area.value.split(/[,;\n]/).filter((x) => x.trim()).length;
      $("#total").textContent = count(size, "item");
      $(".primary").disabled = !size;
    };
    area.oninput();
    return;
  }
  if (page === "loading") {
    main.innerHTML = `<div class="loading" role="status"><div class="loader">${icon("route")}</div><h2>Organizing your stops…</h2><p>Grouping your groceries for ${stores[trip.shop][0]}.</p></div>`;
    timer = setTimeout(() => {
      if (items.some((i) => i.d < 0)) return go("assign");
      trip.order = route().order;
      go("ready");
    }, 1250);
    return;
  }
  if (page === "assign") {
    main.innerHTML = `<h1>One quick check.</h1><p>Which sections should we use for these items?</p>${items.map((i, j) => (i.d < 0 ? `<label>${esc(i.qty + " " + i.name)}<select data-index="${j}">${departments.map((s, k) => `<option value="${k}" ${k === 4 ? "selected" : ""}>${s}</option>`).join("")}</select></label>` : "")).join("")}${button("assign", "Show my route " + icon("arrow-right"))}`;
    return;
  }
  if (page === "ready") {
    main.innerHTML = briefing();
    return;
  }
  if (page === "finish") {
    main.innerHTML = `<div class="finish">${bag}<h1>${done() === n ? "All picked!" : "Checkout"}</h1><p>${done()} of ${n} picked at ${stores[shop][0]}. ${done() === n ? "Time to head to checkout." : count(n - done(), "item") + " skipped. You can still tick them in Full list."}</p>${button("new", "Shop again " + icon("refresh-ccw"))}</div>`;
    return;
  }
  const next = remaining().find((d) => d !== current);
  main.innerHTML = `<div class="between progress"><strong>${stores[shop][0]}</strong><span>${done()} of ${n} picked</span></div><div class="track"><div style="width:${(done() / n) * 100}%"></div></div>${scene(current)}${clusters[current - base] ? `<div class="signhint">${icon("store")}<span>Look for <strong>${clusters[current - base][2]}</strong></span></div>` : ""}<div class="between sectionTitle"><h1>${title(current)}</h1><span class="eyebrow">Stop ${order.indexOf(current) + 1} of ${order.length}</span></div><div class="items">${rows(current)}${nearby(current)}</div><div class="dock"><div class="between">${button("overview", icon("route") + " All stops", "link")}${button("adjust", icon("pencil") + " Edit list", "link")}</div>${button("next", (next == null ? "Head to checkout" : "Next: " + title(next)) + " " + icon("arrow-right"))}</div>`;
}
function rows(d, review = false) {
  return trip.items
    .map((item, i) =>
      stop(item) === d
        ? `<div class="item ${item.done ? "checked" : ""}">${button((review ? "change:" : "tick:") + i, `${review ? "" : `<span class="box">${item.done ? icon("check") : item.skipped ? icon("x") : ""}</span>`}<span class="emoji">${item.emoji}</span><span class="name">${esc(item.name)}${item.skipped ? "<small> · Skipped</small>" : ""}</span>${item.qty ? `<strong class="qty">${esc(item.qty)}</strong>` : ""}${review ? icon("pencil") : ""}`, "pick")}${review ? "" : button("change:" + i, icon("pencil"), "locate")}</div>`
        : "",
    )
    .join("");
}
function peek(id) {
  sheet(
    title(id),
    "<p>Tick anything you find without losing your place.</p>" + rows(id),
  );
  dialog.dataset.peek = String(id);
}
// Older browsers route backdrop events to the dialog itself, as with its padding.
if (!("closedBy" in dialog)) {
  let startedOutside = false;
  function onBackdrop(event) {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
  }
  dialog.addEventListener("pointerdown", (event) => {
    startedOutside = onBackdrop(event);
  });
  dialog.addEventListener("click", (event) => {
    if (startedOutside && onBackdrop(event)) dialog.close();
    startedOutside = false;
  });
}
function sheet(title, html) {
  delete dialog.dataset.peek;
  dialog.innerHTML = `<div class="between"><h2 id="title">${title}</h2>${button("close", icon("x"), "close")}</div><article>${html}</article>`;
  if (!dialog.open) dialog.showModal();
  $(".close").setAttribute("aria-label", "Close");
  $(".close").focus();
}
function full(review = false) {
  sheet(
    review ? "Review sections" : "Full list",
    `<p>${review ? "Tap an item to change its section." : "Found something early? Tick it here without losing your place."}</p>` +
      [...new Set([...trip.order, ...trip.items.map(stop)])]
        .map((d) => `<h3>${title(d)}</h3>${rows(d, review)}`)
        .join(""),
  );
}
function tick(i) {
  let item = trip.items[i];
  item.done = !item.done;
  item.skipped = false;
  if (!trip.order.includes(stop(item))) trip.order.push(stop(item));
  if (trip.page === "finish" && !item.done) {
    trip.page = "shop";
    trip.current = stop(item);
  }
  save();
  const pos = dialog.open ? $("article").scrollTop : 0;
  paint();
  if (dialog.open) {
    if (dialog.dataset.peek) {
      const id = Number(dialog.dataset.peek);
      peek(id);
    } else full();
    $("article").scrollTop = pos;
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  const [action, id] = b.dataset.act.split(":"),
    i = Number(id);
  switch (action) {
    case "store":
      if (trip.shop !== i) trip.items = [];
      trip.shop = i;
      trip.address = "";
      try {
        trip.address = localStorage.getItem("aw-last:" + i) || "";
      } catch {}
      go("paste");
      break;
    case "help":
      sheet(
        "How it works",
        "<p>Choose a supermarket and paste your whole list. Use commas or new lines, with quantities like 3x bananas.</p><p>Check your suggested route, then shop one section at a time. Use Full list to tick anything you spot early.</p><p>Look for similar signs, not exact locations. Tap the pencil if an item belongs in a different group. Progress is stored in this browser.</p>",
      );
      break;
    case "back":
      go(trip.page === "paste" ? "home" : "paste");
      break;
    case "sample":
      if ($("textarea").value.trim())
        sheet("Replace your list?", button("replace", "Use sample list"));
      else loadSample();
      break;
    case "replace":
      dialog.close();
      loadSample();
      break;
    case "calculate": {
      const old = trip.items.slice();
      trip.items = parse(trip.raw);
      if (!trip.items.length) return;
      trip.items.forEach((item) => {
        let j = old.findIndex(
          (x) =>
            x.name.toLowerCase() === item.name.toLowerCase() &&
            x.qty === item.qty,
        );
        if (j >= 0) {
          const prev = old.splice(j, 1)[0];
          item.done = prev.done;
          item.skipped = prev.skipped;
          if (prev.d >= 0) item.d = prev.d;
          if (!item.explicit && !prev.explicit && prev.aisle)
            item.temporary = prev.aisle;
        }
      });
      loadAisles();
      for (const x of trip.items) {
        if (x.temporary && !x.aisle) x.aisle = x.temporary;
        delete x.temporary;
      }
      if (trip.items.every((x) => x.done || x.skipped)) {
        trip.order = [...new Set(trip.items.map(stop))];
        return go("finish");
      }
      go("loading");
      break;
    }
    case "assign":
      document
        .querySelectorAll("select")
        .forEach((s) => (trip.items[s.dataset.index].d = +s.value));
      trip.order = route().order;
      go("ready");
      break;
    case "address":
      addressForm();
      break;
    case "clearBranch":
      try {
        localStorage.removeItem(key());
      } catch {}
      setBranch("");
      break;
    case "start":
      remember();
      trip.current = remaining()[0];
      go("shop");
      break;
    case "peek":
      if (trip.page === "shop") {
        peek(i);
        break;
      }
      sheet(
        title(i),
        (trip.page === "shop"
          ? "<p>Found something here? Tick it without losing your place.</p>"
          : "<p>Tap an item to change its group.</p>") +
          rows(i, trip.page !== "shop"),
      );
      break;
    case "change":
      editStop(i);
      break;
    case "list":
      full();
      break;
    case "tick":
      tick(i);
      break;
    case "next":
      if (pending(trip.current)) {
        const missed = trip.items.filter(
          (x) => stop(x) === trip.current && !x.done && !x.skipped,
        );
        sheet(
          "Still looking?",
          `<p>You have ${count(missed.length, "item")} left in ${title(trip.current)}. Skip for now and find them later in Full list.</p>${button("skip", "Skip " + count(missed.length, "item"))}${button("close", "Keep shopping", "link center")}`,
        );
        break;
      }
      advance();
      break;
    case "skip":
      trip.items
        .filter((x) => stop(x) === trip.current && !x.done)
        .forEach((x) => (x.skipped = true));
      advance();
      break;
    case "adjust":
      go("paste");
      break;
    case "overview":
      sheet("All stops", storeLink() + trail(true));
      break;
    case "jump":
      trip.current = i;
      go("shop");
      break;
    case "new":
      trip = {
        stopsVersion: 2,
        page: "home",
        raw: "",
        items: [],
        order: [],
        shop: null,
        current: null,
      };
      go("home");
      break;
    case "close":
      dialog.close();
      break;
  }
});
function advance() {
  trip.current = remaining()[0];
  go(trip.current == null ? "finish" : "shop");
  if (
    trip.page === "shop" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    $(".world>svg")?.animate(
      [{ transform: "scale(1.24)" }, { transform: "scale(1)" }],
      { duration: 550, easing: "ease-out" },
    );
}
function loadSample() {
  trip.items = [];
  $("textarea").value = sample;
  $("textarea").oninput();
  $("textarea").scrollTop = 0;
}
if (trip.stopsVersion !== 2) {
  const focused = trip.items.find((x) => stop(x) === trip.current);
  trip.items.forEach((x) => {
    let info = identify(x.name);
    if (info.d >= 0) Object.assign(x, info);
  });
  if (focused) trip.current = stop(focused);
  trip.stopsVersion = 2;
  loadAisles();
  trip.order = route().order;
  if (trip.page === "shop" && !trip.order.includes(trip.current))
    trip.current = remaining()[0] ?? trip.order[0];
  save();
}
paint();
