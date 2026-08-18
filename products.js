/*
  POOJA HANDICRAFTS — PRODUCT & RATE DATA
  =========================================
  This is the ONE file you need to edit to change products, prices, or images.
  Every page on the site (catalog + rate lists) reads from this file.

  HOW TO ADD A PHOTO:
  1. Put your image file inside the /images folder next to this file.
  2. Name it to match the "image" value already set for that item below
     (e.g. DS001 (A) expects images/DS001-A.jpg) — or rename the "image"
     value to match whatever filename you used.
  3. Any format works (.jpg, .png, .webp). Roughly square photos look best.
  If a file is missing, the site automatically falls back to a simple icon —
  nothing breaks, so you can add photos gradually, one item at a time.

  HOW TO EDIT A PRICE:
  Find the item by its "code" (e.g. "DS001 (A)") and change the number
  inside its "prices" block. mrp = MRP, A-E = Party A to Party E rates.

  HOW TO ADD A NEW ITEM:
  Copy one whole { ... } block below, paste it before the closing ]
  bracket, add a comma after the previous item, then fill in your own
  code, name, category, finish, size, image and prices.

  HOW TO REMOVE AN ITEM:
  Delete its whole { ... } block (and the comma before/after it).

  Categories currently used: Railway, Railway Jali, Flower
  Finishes currently used: COPPER, GOLDEN, NICKEL, BLACK, SILVER
  Save the file, refresh the site in your browser — no build step needed.
*/

const PRODUCTS = [
  {
    code: "DS001 (A)",
    baseCode: "DS001",
    variant: "A",
    name: "RAILWAY 6 IN COPPER",
    category: "Railway",
    finish: "COPPER",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS001-A.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS001 (B)",
    baseCode: "DS001",
    variant: "B",
    name: "RAILWAY 6 IN GOLDEN",
    category: "Railway",
    finish: "GOLDEN",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS001-B.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS001 (C)",
    baseCode: "DS001",
    variant: "C",
    name: "RAILWAY 6 IN NIKLE",
    category: "Railway",
    finish: "NICKEL",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS001-C.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS002 (A)",
    baseCode: "DS002",
    variant: "A",
    name: "RAILWAY 8 IN COPPER",
    category: "Railway",
    finish: "COPPER",
    sizeInch: "8",
    l: 8, w: 5, h: 8,
    image: "images/DS002-A.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS002 (B)",
    baseCode: "DS002",
    variant: "B",
    name: "RAILWAY 8 IN GOLDEN",
    category: "Railway",
    finish: "GOLDEN",
    sizeInch: "8",
    l: 8, w: 5, h: 8,
    image: "images/DS002-B.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS002 (C)",
    baseCode: "DS002",
    variant: "C",
    name: "RAILWAY 8 IN NIKLE",
    category: "Railway",
    finish: "NICKEL",
    sizeInch: "8",
    l: 8, w: 5, h: 8,
    image: "images/DS002-C.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS003 (A)",
    baseCode: "DS003",
    variant: "A",
    name: "RAILWAY 10 IN COPPER",
    category: "Railway",
    finish: "COPPER",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS003-A.jpg",
    prices: { mrp: 4400, A: 1056, B: 1012, C: 968, D: 924, E: 880 }
  },
  {
    code: "DS003 (B)",
    baseCode: "DS003",
    variant: "B",
    name: "RAILWAY 10 IN GOLDEN",
    category: "Railway",
    finish: "GOLDEN",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS003-B.jpg",
    prices: { mrp: 4400, A: 1056, B: 1012, C: 968, D: 924, E: 880 }
  },
  {
    code: "DS003 (C)",
    baseCode: "DS003",
    variant: "C",
    name: "RAILWAY 10 IN NIKLE",
    category: "Railway",
    finish: "NICKEL",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS003-C.jpg",
    prices: { mrp: 4400, A: 1056, B: 1012, C: 968, D: 924, E: 880 }
  },
  {
    code: "DS004 (A)",
    baseCode: "DS004",
    variant: "A",
    name: "RAILWAY 12 IN COPPER",
    category: "Railway",
    finish: "COPPER",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS004-A.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS004 (B)",
    baseCode: "DS004",
    variant: "B",
    name: "RAILWAY 12 IN GOLDEN",
    category: "Railway",
    finish: "GOLDEN",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS004-B.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS004 (C)",
    baseCode: "DS004",
    variant: "C",
    name: "RAILWAY 12 IN NIKLE",
    category: "Railway",
    finish: "NICKEL",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS004-C.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS005 (A)",
    baseCode: "DS005",
    variant: "A",
    name: "RAILWAY JALI COPPER 6 INCH",
    category: "Railway Jali",
    finish: "COPPER",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS005-A.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS005 (B)",
    baseCode: "DS005",
    variant: "B",
    name: "RAILWAY JALI GOLDEN 6 INCH",
    category: "Railway Jali",
    finish: "GOLDEN",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS005-B.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS005 (C)",
    baseCode: "DS005",
    variant: "C",
    name: "RAILWAY JALI BLACK 6 INCH",
    category: "Railway Jali",
    finish: "BLACK",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS005-C.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS005 (D)",
    baseCode: "DS005",
    variant: "D",
    name: "RAILWAY JALI SILVER 6 INCH",
    category: "Railway Jali",
    finish: "SILVER",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS005-D.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS006 (A)",
    baseCode: "DS006",
    variant: "A",
    name: "RAILWAY JALI COPPER 8 INCH",
    category: "Railway Jali",
    finish: "COPPER",
    sizeInch: "8",
    l: 8, w: 4, h: 8,
    image: "images/DS006-A.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS006 (B)",
    baseCode: "DS006",
    variant: "B",
    name: "RAILWAY JALI GOLDEN 8 INCH",
    category: "Railway Jali",
    finish: "GOLDEN",
    sizeInch: "8",
    l: 8, w: 4, h: 8,
    image: "images/DS006-B.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS006 (C)",
    baseCode: "DS006",
    variant: "C",
    name: "RAILWAY JALI BLACK 8 INCH",
    category: "Railway Jali",
    finish: "BLACK",
    sizeInch: "8",
    l: 8, w: 4, h: 8,
    image: "images/DS006-C.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS006 (D)",
    baseCode: "DS006",
    variant: "D",
    name: "RAILWAY JALI SILVER 8 INCH",
    category: "Railway Jali",
    finish: "SILVER",
    sizeInch: "8",
    l: 8, w: 4, h: 8,
    image: "images/DS006-D.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS007 (A)",
    baseCode: "DS007",
    variant: "A",
    name: "RAILWAY JALI COPPER 10 INCH",
    category: "Railway Jali",
    finish: "COPPER",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS007-A.jpg",
    prices: { mrp: 4450, A: 1068, B: 1023.5, C: 979, D: 934.5, E: 890 }
  },
  {
    code: "DS007 (B)",
    baseCode: "DS007",
    variant: "B",
    name: "RAILWAY JALI GOLDEN 10 INCH",
    category: "Railway Jali",
    finish: "GOLDEN",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS007-B.jpg",
    prices: { mrp: 4450, A: 1068, B: 1023.5, C: 979, D: 934.5, E: 890 }
  },
  {
    code: "DS007 (C)",
    baseCode: "DS007",
    variant: "C",
    name: "RAILWAY JALI BLACK 10 INCH",
    category: "Railway Jali",
    finish: "BLACK",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS007-C.jpg",
    prices: { mrp: 4450, A: 1068, B: 1023.5, C: 979, D: 934.5, E: 890 }
  },
  {
    code: "DS007 (D)",
    baseCode: "DS007",
    variant: "D",
    name: "RAILWAY JALI SILVER 10 INCH",
    category: "Railway Jali",
    finish: "SILVER",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS007-D.jpg",
    prices: { mrp: 4450, A: 1068, B: 1023.5, C: 979, D: 934.5, E: 890 }
  },
  {
    code: "DS008 (A)",
    baseCode: "DS008",
    variant: "A",
    name: "RAILWAY JALI COPPER 12 INCH",
    category: "Railway Jali",
    finish: "COPPER",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS008-A.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS008 (B)",
    baseCode: "DS008",
    variant: "B",
    name: "RAILWAY JALI GOLDEN 12 INCH",
    category: "Railway Jali",
    finish: "GOLDEN",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS008-B.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS008 (C)",
    baseCode: "DS008",
    variant: "C",
    name: "RAILWAY JALI BLACK 12 INCH",
    category: "Railway Jali",
    finish: "BLACK",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS008-C.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS008 (D)",
    baseCode: "DS008",
    variant: "D",
    name: "RAILWAY JALI SILVER 12 INCH",
    category: "Railway Jali",
    finish: "SILVER",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS008-D.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS009 (A)",
    baseCode: "DS009",
    variant: "A",
    name: "FLOWER COPPER 6 INCH",
    category: "Flower",
    finish: "COPPER",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS009-A.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS009 (B)",
    baseCode: "DS009",
    variant: "B",
    name: "FLOWER GOLDEN 6 INCH",
    category: "Flower",
    finish: "GOLDEN",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS009-B.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS009 (C)",
    baseCode: "DS009",
    variant: "C",
    name: "FLOWER SILVER 6 INCH",
    category: "Flower",
    finish: "SILVER",
    sizeInch: "6",
    l: 6, w: 4, h: 6,
    image: "images/DS009-C.jpg",
    prices: { mrp: 2850, A: 684, B: 655.5, C: 627, D: 598.5, E: 570 }
  },
  {
    code: "DS010 (A)",
    baseCode: "DS010",
    variant: "A",
    name: "FLOWER COPPER 8 INCH",
    category: "Flower",
    finish: "COPPER",
    sizeInch: "8",
    l: 8, w: 4, h: 6,
    image: "images/DS010-A.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS010 (B)",
    baseCode: "DS010",
    variant: "B",
    name: "FLOWER GOLDEN 8 INCH",
    category: "Flower",
    finish: "GOLDEN",
    sizeInch: "8",
    l: 8, w: 4, h: 6,
    image: "images/DS010-B.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS010 (C)",
    baseCode: "DS010",
    variant: "C",
    name: "FLOWER SILVER 8 INCH",
    category: "Flower",
    finish: "SILVER",
    sizeInch: "8",
    l: 8, w: 4, h: 6,
    image: "images/DS010-C.jpg",
    prices: { mrp: 3450, A: 828, B: 793.5, C: 759, D: 724.5, E: 690 }
  },
  {
    code: "DS011 (A)",
    baseCode: "DS011",
    variant: "A",
    name: "FLOWER COPPER 10 INCH",
    category: "Flower",
    finish: "COPPER",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS011-A.jpg",
    prices: { mrp: 4450, A: 1068, B: 1023.5, C: 979, D: 934.5, E: 890 }
  },
  {
    code: "DS011 (B)",
    baseCode: "DS011",
    variant: "B",
    name: "FLOWER GOLDEN 10 INCH",
    category: "Flower",
    finish: "GOLDEN",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS011-B.jpg",
    prices: { mrp: 4450, A: 1068, B: 1023.5, C: 979, D: 934.5, E: 890 }
  },
  {
    code: "DS011 (C)",
    baseCode: "DS011",
    variant: "C",
    name: "FLOWER SILVER 10 INCH",
    category: "Flower",
    finish: "SILVER",
    sizeInch: "10",
    l: 10, w: 5, h: 10,
    image: "images/DS011-C.jpg",
    prices: { mrp: 4450, A: 1068, B: 1023.5, C: 979, D: 934.5, E: 890 }
  },
  {
    code: "DS012 (A)",
    baseCode: "DS012",
    variant: "A",
    name: "FLOWER COPPER 12 INCH",
    category: "Flower",
    finish: "COPPER",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS012-A.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS012 (B)",
    baseCode: "DS012",
    variant: "B",
    name: "FLOWER GOLDEN 12 INCH",
    category: "Flower",
    finish: "GOLDEN",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS012-B.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  },
  {
    code: "DS012 (C)",
    baseCode: "DS012",
    variant: "C",
    name: "FLOWER SILVER 12 INCH",
    category: "Flower",
    finish: "SILVER",
    sizeInch: "12",
    l: 12, w: 5, h: 12,
    image: "images/DS012-C.jpg",
    prices: { mrp: 5250, A: 1260, B: 1207.5, C: 1155, D: 1102.5, E: 1050 }
  }
];

// Friendly labels shown in the site UI for each rate-list key.
const RATE_LISTS = {
  mrp: { label: "MRP",     sub: "Maximum Retail Price" },
  A:   { label: "Party A", sub: "Rate List A" },
  B:   { label: "Party B", sub: "Rate List B" },
  C:   { label: "Party C", sub: "Rate List C" },
  D:   { label: "Party D", sub: "Rate List D" },
  E:   { label: "Party E", sub: "Rate List E" }
};

if (typeof module !== "undefined") { module.exports = { PRODUCTS, RATE_LISTS }; }