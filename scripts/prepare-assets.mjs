import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_IMG = path.join(ROOT, 'public', 'products');
const OUT_BAN = path.join(ROOT, 'public', 'banners');

/* ---------- category config (order + copy shown on the site) ---------- */
const CATEGORIES = [
  {
    slug: 'lighting', dir: 'lighting', name: 'Lighting',
    tagline: 'Light up every space',
    blurb: 'Brighten your home, office or outdoor space with our selection of modern, decorative and energy-efficient lighting solutions.',
    cta: 'Shop Lighting', priceRange: [45, 890], accent: 'blue',
  },
  {
    slug: 'books', dir: 'books', name: 'Books',
    tagline: 'Read. Learn. Grow.',
    blurb: 'Discover books for education, personal development, business, entertainment, children and everyday learning.',
    cta: 'Explore Books', priceRange: [35, 320], accent: 'red',
  },
  {
    slug: 'mobiles-electronics', dir: 'mobile & computers', name: 'Mobiles & Electronics',
    tagline: 'Stay connected, always',
    blurb: 'Stay connected with smartphones, accessories, televisions, audio products, computers, gadgets and other electronic essentials.',
    cta: 'Shop Electronics', priceRange: [180, 18500], accent: 'blue',
  },
  {
    slug: 'home-appliances', dir: 'home appliances', name: 'Home Appliances',
    tagline: 'Everyday living, made easier',
    blurb: 'Make everyday living easier with practical and reliable appliances for your kitchen, bedroom, laundry and home.',
    cta: 'Shop Home Appliances', priceRange: [260, 4800], accent: 'red',
  },
  {
    slug: 'supermarket', dir: 'supermarket', name: 'Supermarket',
    tagline: 'Fresh picks & daily essentials',
    blurb: 'Find groceries, beverages, household essentials, personal care products and everyday necessities conveniently in one place.',
    cta: 'Visit Supermarket', priceRange: [12, 145], accent: 'blue',
  },
  {
    slug: 'sports-fitness', dir: 'sports & fitness', name: 'Sports & Fitness',
    tagline: 'Train hard, play harder',
    blurb: 'Support your active lifestyle with fitness equipment, sporting goods, workout accessories and recreational products.',
    cta: 'Shop Sports & Fitness', priceRange: [90, 3900], accent: 'red',
  },
  {
    slug: 'furniture', dir: 'furniture', name: 'Furniture',
    tagline: 'Comfort that lasts',
    blurb: 'Transform your home or workspace with functional and stylish furniture designed for comfort and everyday living.',
    cta: 'Explore Furniture', priceRange: [420, 12500], accent: 'blue',
  },
  {
    slug: 'best-deals', dir: 'Best Deals', name: 'Best Deals',
    tagline: 'Big deals. Better savings.',
    blurb: 'Save more with carefully selected discounts, special promotions and limited-time offers across our most popular categories.',
    cta: 'View Best Deals', priceRange: [180, 5200], accent: 'red',
  },
];

/* Some supplier filenames are stock codes or export artefacts — name them by hand. */
const NAME_OVERRIDES = {
  '144953a-1.jpg': 'AKAI SPLIT AIR CONDITIONER 1.5HP INVERTER ASplit-12CI',
  'macbook-air-m2-2022-resized.jpg': 'APPLE MACBOOK AIR M2 13.6" 8GB 256GB SSD 2022',
  'Dell XPS 15 (2022) .webp': 'DELL XPS 15 LAPTOP 2022 INTEL CORE I7 16GB 512GB SSD',
  'HP – 15.6 Touch-Screen Laptop – Intel Core i3 1315U 2023 – 8GB Memory – 256GB SSD – Natural Silver.webp':
    'HP 15.6" TOUCH-SCREEN LAPTOP INTEL CORE I3 8GB 256GB SSD SILVER',
  'HP 24-cr0343nh All-in-One Desktop Intel Core i5-1334U Processor - 8GB RAM - 512GB SSD Storage Intel Iris Xe graphics - 23.8 inch FHD Touch Display - Windows 11 - Jack black.png':
    'HP ALL-IN-ONE DESKTOP 23.8" TOUCH INTEL CORE I5 8GB 512GB SSD 24-CR0343NH',
  'HOMII TABLET XBOOK 10M 2GB 64GB 10.1"': 'HOMII TABLET XBOOK 10M 2GB 64GB 10.1 INCH',
  'ENVELOPE PADDED E:2 ABB.png': 'PADDED ENVELOPE E/2 ABB PACK',
  'ALL THE LIGHT WE CANNOT SEE.png': 'ALL THE LIGHT WE CANNOT SEE - ANTHONY DOERR',
  'SOFA 3 SEATER ELECTRIC BROWN 208 X 93 X 100CM HD-2213-3BR.png': 'ELECTRIC RECLINER SOFA 3 SEATER BROWN HD-2213-3BR',
  'BANQUET CHAIR.jpg': 'BANQUET CHAIR STACKABLE PADDED SEAT',
  'BED LEATHER SPH-110.jpg': 'LEATHER UPHOLSTERED BED KING SIZE SPH-110',
};

/* ---------- helpers ---------- */
const MAGIC = [
  [Buffer.from([0x89, 0x50, 0x4e, 0x47]), 'png'],
  [Buffer.from([0xff, 0xd8, 0xff]), 'jpg'],
  [Buffer.from('GIF8'), 'gif'],
];

function sniffExt(file) {
  const ext = path.extname(file).toLowerCase().replace('.', '');
  if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif'].includes(ext)) return ext === 'jpeg' ? 'jpg' : ext;
  const fd = fs.openSync(file, 'r');
  const buf = Buffer.alloc(16);
  fs.readSync(fd, buf, 0, 16, 0);
  fs.closeSync(fd);
  if (buf.slice(8, 12).toString() === 'WEBP') return 'webp';
  for (const [sig, e] of MAGIC) if (buf.slice(0, sig.length).equals(sig)) return e;
  return null;
}

const slugify = (s) =>
  s.toLowerCase()
    .replace(/[’'"”“]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);

const SMALL = new Set(['and', 'with', 'in', 'for', 'the', 'of', 'a', 'to', 'on']);
const KEEP_UPPER = new Set(['TV', 'LED', 'UHD', 'AVR', 'SSD', 'RAM', 'GB', 'MB', 'TB', 'KG', 'ML', 'MP3', 'FHD', 'HD', 'AI', '3W', '9V', 'HP', 'AB', 'SR', 'ST', 'PK', 'W', 'L']);

function titleize(raw) {
  let s = raw.replace(/\.[a-z0-9]+$/i, '').replace(/\s+/g, ' ').replace(/\s*[:\-]\s*$/, '').trim();
  // slug-style filenames ("lego-web-banner-copy") have no spaces: unhyphenate and drop export noise
  if (!s.includes(' ') && /[-_]/.test(s)) {
    s = s.replace(/[-_]+/g, ' ').replace(/\b(resized|copy|final|web|widget|px|edit|\d+x\d+)\b/gi, ' ').trim();
  }
  s = s.replace(/([A-Za-z0-9])\s*:\s*([A-Za-z0-9])/g, '$1/$2'); // "30W:865" -> "30W/865"
  return s
    .split(' ')
    .map((w) => {
      const bare = w.replace(/[^A-Za-z0-9]/g, '');
      if (!bare) return w;
      const lowerBare = bare.toLowerCase();
      if (SMALL.has(lowerBare)) return lowerBare;         // "48 Laws of Power", not "OF"
      if (/\d/.test(w)) return w.toUpperCase();          // model codes / specs stay uppercase
      if (KEEP_UPPER.has(bare.toUpperCase())) return w.toUpperCase();
      if (bare.length <= 2 && bare === bare.toUpperCase()) return w.toUpperCase();
      // vowel-less short tokens are acronyms / model codes: GWS, XPS, MDL, ST
      if (bare.length <= 4 && !/[AEIOUYaeiouy]/.test(bare)) return w.toUpperCase();
      const lower = w.toLowerCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\bMacbook\b/g, 'MacBook')
    .replace(/\bWE\b/g, 'We')
    .replace(/\bIphone\b/g, 'iPhone')
    .replace(/\b(\d)SEATER\b/gi, '$1-Seater')
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}

// deterministic pseudo-random from a string so prices never shuffle between builds
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}
const pick = (str, salt, arr) => arr[hash(str + salt) % arr.length];

/* Keyword tiers keep prices believable: a mouse must never cost more than a laptop.
   First match wins, so order matters. Falls back to the category range. */
const PRICE_TIERS = [
  // accessories first, so "MOBILE S25 CASE" is priced as a case and not as a phone
  [/\bCASE\b|\bMOUSE\b|PENDRIVE|MEMORY CARD|\bUSB\b|\bCABLE\b|CHARGER|POWER BANK|EARPHONE|MOUSE PAD/i, [35, 320]],
  [/MACBOOK|\bXPS\b|ALL-IN-ONE|ALL IN ONE|DESKTOP/i, [7500, 19500]],
  [/LAPTOP/i, [5200, 12500]],
  [/\bLED TV\b|\bTV\b|TELEVISION/i, [2200, 7800]],
  [/TABLET|XBOOK/i, [850, 2600]],
  [/GALAXY MOBILE|MOBILE (A|S)\d|SMARTPHONE|\bPOP 20\b/i, [1100, 6800]],
  [/FRIDGE|FREEZER|WINE COOLER|WASHING MACHINE|AIR CONDITIONER/i, [2400, 6900]],
  [/SPINNING BIKE|TREADMILL|AB CARE|MASSAG/i, [1250, 3900]],
  [/\bSOFA\b|\bBED\b|WARDROBE|DINING/i, [1900, 9800]],
  [/\bCHAIR\b|\bSTOOL\b|\bTABLE\b/i, [420, 2400]],
  [/AIR FRYER|GAS STOVE|GAS COOKER|MICROWAVE|CEILING FAN|\bSAFE\b|\bAVR\b|GRINDER|CAMERA|HELMET/i, [380, 2200]],
  [/BLENDER|STEAM IRON|KETTLE|TOASTER|SPEAKER|HEADPHONE|SMART WATCH|ROUTER|PRINTER/i, [180, 950]],
  [/RACKET|\bBALL\b|SHINGUARD|DUMBBELL|SKIPPING/i, [70, 480]],
  [/\bBULB\b|SPOTLIGHT|FLOOD LIGHT|BATTERY|MOTION SENSOR|\bSENSOR\b|TORCH|\bLAMP\b|MP3 PLAYER/i, [18, 260]],
  [/\bBOOKS?\b|STOR(Y|IES)|ACTIVITY|PENCIL|ENVELOPE|\bLAWS\b|QUESTIONS|CONFESSIONS|SERIES/i, [25, 180]],
  [/PAPRIKA|BISCUIT|CRACKER|LEMONADE|DETERGENT|VASELINE|ROLL ON|BODY OIL|\bSOAP\b|\bMILK\b|BUTTER/i, [9, 95]],
];

function priceFor(rawName, fallbackRange) {
  const tier = PRICE_TIERS.find(([re]) => re.test(rawName));
  const [min, max] = tier ? tier[1] : fallbackRange;
  const h = hash(rawName);
  const raw = min + ((h % 1000) / 1000) * (max - min);
  if (raw < 100) return Math.round(raw) + 0.99;
  if (raw < 1000) return Math.round(raw / 5) * 5 - 0.05;
  return Math.round(raw / 50) * 50 - 0.05;
}

/* Long supplier descriptions make ugly cards — keep a trimmed display name too. */
function shortName(name) {
  const head = name.split(/\s+[-–—]\s+/)[0].trim();
  // only trust the head segment if it is descriptive on its own
  let s = head.split(' ').length >= 4 ? head : name;
  const words = s.split(' ');
  if (words.length > 9) s = words.slice(0, 9).join(' ');
  return s.replace(/[,\-–—:]$/, '').replace(/\s+(x|X)$/, '').trim();
}

const BRANDS = ['AKAI', 'BINATONE', 'BAUHN', 'HP', 'SAMSUNG', 'KODAK', 'MIDEA', 'BOSCH', 'TECNO', 'ADIDAS', 'COSCO', 'VASELINE', 'REXONA', 'CUETARA', 'YALE', 'ENERGIZER', 'DELL', 'MONSTER', 'SANDISK', 'ECOLINK', 'STUDDS', 'HOMII', 'DOMS', 'CARMENCITA', 'SUNKIST', 'ZIP STAR', 'MACBOOK', 'LEGO'];

function brandOf(raw) {
  const up = raw.toUpperCase();
  const found = BRANDS.find((b) => up.includes(b));
  if (found === 'MACBOOK') return 'Apple';
  return found ? titleize(found) : "Kiyan's Choice";
}

/* ---------- run ---------- */
fs.rmSync(OUT_IMG, { recursive: true, force: true });
fs.rmSync(OUT_BAN, { recursive: true, force: true });
fs.mkdirSync(OUT_IMG, { recursive: true });
fs.mkdirSync(OUT_BAN, { recursive: true });

const products = [];
const catalog = [];

for (const cat of CATEGORIES) {
  const srcDir = path.join(ROOT, 'images', cat.dir);
  if (!fs.existsSync(srcDir)) { console.warn('MISSING category folder:', cat.dir); continue; }
  const destDir = path.join(OUT_IMG, cat.slug);
  fs.mkdirSync(destDir, { recursive: true });

  const files = fs.readdirSync(srcDir).filter((f) => !f.startsWith('.')).sort();
  let count = 0;
  for (const f of files) {
    const src = path.join(srcDir, f);
    if (!fs.statSync(src).isFile()) continue;
    const ext = sniffExt(src);
    if (!ext) { console.warn('  skipped (not an image):', f); continue; }

    const source = NAME_OVERRIDES[f] || f;
    const name = titleize(source);
    let slug = slugify(name) || `item-${count}`;
    if (products.some((p) => p.slug === slug)) slug = `${slug}-${count}`;
    const fileName = `${slug}.${ext}`;
    fs.copyFileSync(src, path.join(destDir, fileName));

    const price = priceFor(source, cat.priceRange);
    const discounted = cat.slug === 'best-deals' || hash(name + 'd') % 100 < 38;
    const pct = pick(name, 'pct', cat.slug === 'best-deals' ? [15, 20, 25, 30, 35, 40] : [10, 15, 20, 25]);
    const oldPrice = discounted ? Math.round((price / (1 - pct / 100)) / 5) * 5 - 0.05 : null;

    products.push({
      id: `${cat.slug}-${count}`,
      slug,
      name,
      shortName: shortName(name),
      brand: brandOf(source),
      category: cat.slug,
      categoryName: cat.name,
      image: `/products/${cat.slug}/${encodeURIComponent(fileName)}`,
      price,
      oldPrice,
      discount: oldPrice ? pct : 0,
      rating: 3.6 + (hash(name + 'r') % 14) / 10,
      reviews: 6 + (hash(name + 'v') % 240),
      inStock: hash(name + 's') % 100 > 6,
      isNew: hash(name + 'n') % 100 < 30,
      featured: hash(name + 'f') % 100 < 42,
      unitsLeft: 3 + (hash(name + 'u') % 40),
    });
    count++;
  }
  catalog.push({ ...cat, count });
  console.log(`${cat.name.padEnd(22)} ${count} products`);
}

/* banners */
const banSrc = path.join(ROOT, 'hero section banners');
const banners = [];
for (const f of fs.readdirSync(banSrc).filter((f) => !f.startsWith('.')).sort()) {
  const src = path.join(banSrc, f);
  if (!fs.statSync(src).isFile()) continue;
  const ext = sniffExt(src);
  if (!ext) continue;
  const fileName = `${slugify(path.basename(f, path.extname(f)))}.${ext}`;
  fs.copyFileSync(src, path.join(OUT_BAN, fileName));
  banners.push(`/banners/${fileName}`);
}
console.log('banners:', banners.length);

const banner = (f) => banners.find((b) => b.includes(f)) || banners[0];

const HERO = [
  {
    image: banner('supermarket-widget'),
    eyebrow: 'Kiyan’s Supermarket',
    title: 'Your Everyday Shopping Destination',
    text: 'Everything you need. Great prices. Delivered with convenience.',
    primary: { label: 'Shop Now', to: '/categories' },
    secondary: { label: 'Explore Categories', to: '/categories' },
    theme: 'blue',
  },
  {
    image: banner('kerry-gold'),
    eyebrow: 'Supermarket Essentials',
    title: 'Fresh Picks, Everyday Prices',
    text: 'Groceries, beverages, household and personal care essentials — all in one basket.',
    primary: { label: 'Visit Supermarket', to: '/category/supermarket' },
    secondary: { label: 'View Best Deals', to: '/category/best-deals' },
    theme: 'red',
  },
  {
    image: banner('seara'),
    eyebrow: 'Big Deals. Better Savings.',
    title: 'Limited-Time Prices Across Every Aisle',
    text: 'More value for every cedi on the products you already love.',
    primary: { label: 'Shop Best Deals', to: '/category/best-deals' },
    secondary: { label: 'Shop All Categories', to: '/categories' },
    theme: 'blue',
  },
  {
    image: banner('lego'),
    eyebrow: 'New Arrivals',
    title: 'Something New Just Arrived',
    text: 'Gadgets, home essentials, furniture, toys and lifestyle products — freshly stocked.',
    primary: { label: 'Explore New Arrivals', to: '/categories' },
    secondary: { label: 'Shop Electronics', to: '/category/mobiles-electronics' },
    theme: 'red',
  },
];

const out = `// AUTO-GENERATED by scripts/prepare-assets.mjs — run \`npm run assets\` to rebuild.
export const heroSlides = ${JSON.stringify(HERO, null, 2)};

export const banners = ${JSON.stringify(banners, null, 2)};

export const categories = ${JSON.stringify(catalog.map(({ dir, priceRange, ...rest }) => rest), null, 2)};

export const products = ${JSON.stringify(products, null, 2)};

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const productsByCategory = (slug) => products.filter((p) => p.category === slug);
export const getProduct = (slug) => products.find((p) => p.slug === slug);
`;

fs.writeFileSync(path.join(ROOT, 'src', 'data', 'catalog.js'), out);
console.log(`\ntotal: ${products.length} products across ${catalog.length} categories`);
