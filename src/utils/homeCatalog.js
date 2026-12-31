// Explicit image groups mirror the server's category matching. Do not use
// unrelated products or external stock photography for a named category card.
export const featureCategories = [
  { title: "T-Shirts", key: "tshirts" },
  { title: "Lowers", key: "lowers" },
  { title: "Gym Fit", key: "gym" },
  { title: "Swimming Costumes", key: "swimming" },
  { title: "Jeans", key: "jeans" },
  { title: "Cargo Pants", key: "cargo" },
  { title: "Shampoo", key: "shampoo" },
  { title: "Face Cream", key: "faceCream" },
];

export const extraCategories = [
  { title: "Perfumes", key: "perfumes" },
  { title: "Body Wash", key: "bodyWash" },
  { title: "Makeup", key: "makeup" },
  { title: "Caps", key: "caps" },
  { title: "Towels", key: "towels" },
  { title: "Bottles", key: "bottles" },
];

// Editorial illustrations are enabled only when the server confirms a
// matching published product from the store's supplied subcategories.
const editorial = {
  maleTshirt: ["Men's T-shirts", "tshirt-black", "tshirt-ivory"],
  maleTrack: ["Men's track pants", "lower-charcoal"],
  maleTrouser: ["Men's trousers", "men-trouser"],
  maleGym: ["Men's gym fits", "men-gym"],
  maleShorts: ["Men's shorts", "men-shorts"],
  femaleTrouser: ["Women's trousers", "women-trouser-cream", "women-trouser-charcoal", "trousers"],
  femaleTrack: ["Women's track pants", "women-track-olive", "women-track-brown", "lower-women", "lower-brown"],
  lipstick: ["Lipstick", "lipstick-red", "lipstick"],
  eyeliner: ["Kajal and eyeliner", "eyeliner"],
  compact: ["Compact powder", "compact"],
  foundation: ["Foundation", "foundation"],
  perfume: ["Perfume", "perfume"],
  faceWash: ["Face wash", "face-wash"],
  faceCream: ["Face cream", "face-cream"],
  shampoo: ["Shampoo", "shampoo"],
  conditioner: ["Conditioner", "conditioner"],
  bodyWash: ["Body wash", "body-wash"],
  scrub: ["Body scrub", "body-scrub"],
  sunscreen: ["Sunscreen", "sunscreen"],
  hairColor: ["Hair colour", "hair-color"],
  deodorant: ["Deodorant", "deodorant"],
  rollOn: ["Roll-on", "roll-on"],
  wipes: ["Makeup remover wipes", "wipes"],
  handkerchiefs: ["Handkerchiefs", "handkerchiefs"],
};

// Four distinct editorial arrangements, alternating eight and six photos.
// A slide uses only eligible types, adding other catalogue-backed photos
// when necessary to fill the arrangement rather than inventing inventory.
const slideTypes = [
  ["femaleTrouser", "lipstick", "maleTshirt", "femaleTrack", "perfume", "compact", "faceWash", "maleTrack", "foundation", "eyeliner", "shampoo", "maleTrouser"],
  ["femaleTrack", "maleTshirt", "femaleTrouser", "maleTrack", "maleGym", "maleTrouser", "maleShorts"],
  ["lipstick", "foundation", "compact", "eyeliner", "faceWash", "sunscreen", "faceCream", "shampoo", "conditioner", "bodyWash", "scrub", "wipes", "hairColor", "perfume", "rollOn"],
  ["perfume", "handkerchiefs", "rollOn", "deodorant", "wipes", "hairColor", "shampoo", "conditioner", "bodyWash", "faceCream", "scrub"],
];
const fallbackTypes = [...new Set(slideTypes.flat())];
const slideLimits = [8, 6, 8, 6];

// Category cards continue using their original catalogue photographs.
export const categoryPhotos = (products = []) =>
  [...new Set(products.flatMap((product) => product.images || []))];

export function getHeroTiles(groups = {}, slideIndex = 0) {
  const availability = groups.editorialAvailability || {};
  const available = (key) => availability[key] === true;
  const primary = (slideTypes[slideIndex] || slideTypes[0]).filter(available);
  const limit = slideLimits[slideIndex] || 8;
  const tiles = [];
  const used = new Set();
  const append = (keys) => {
    for (let variant = 0; tiles.length < limit; variant++) {
      let found = false;
      for (const type of keys) {
        const [label, ...files] = editorial[type];
        const file = files[variant];
        if (!file) continue;
        found = true;
        if (used.has(file)) continue;
        used.add(file);
        tiles.push({ key: file, name: label, images: ["/editorial/" + file + ".webp"] });
        if (tiles.length >= limit) break;
      }
      if (!found) break;
    }
  };
  append(primary);
  if (tiles.length < limit) append(fallbackTypes.filter(available));
  return tiles;
}

export const heroGridClass = (count, slideIndex) =>
  `hero-mosaic hero-mosaic-${count} hero-mosaic-slide-${slideIndex}`;

export function catalogCategoryDestination(product) {
  if (!product?.subCategory) return null;
  const prefix = {
    Men: "/men/products/",
    Women: "/women/products/",
    Kids: "/kids/products/",
    Jewellery: "/jewellery/products/",
    "Mens-Cosmetics": "/cosmetics/products/men/",
    "Womens-Cosmetics": "/cosmetics/products/women/",
    "Kids-Cosmetics": "/cosmetics/products/kids/",
  }[product.category];
  return prefix ? prefix + encodeURIComponent(product.subCategory) : null;
}
