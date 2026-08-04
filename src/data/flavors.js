import chocolate from "../assets/flavor-1.png";
import vanilla from "../assets/flavor-2.png";
import redVelvet from "../assets/flavor-3.png";
import strawberry from "../assets/flavor-3.png";
import mint from "../assets/flavor-3.png";
import blueberry from "../assets/flavor-3.png";
import mango from "../assets/flavor-3.png";
import caramel from "../assets/flavor-3.png";
import cookies from "../assets/flavor-3.png";
import pistachio from "../assets/flavor-3.png";
import coffee from "../assets/flavor-3.png";
import cottonCandy from "../assets/flavor-3.png";
import lemon from "../assets/flavor-3.png";
import berry from "../assets/flavor-3.png";
import hazelnut from "../assets/flavor-3.png";
import pineapple from "../assets/flavor-3.png";

export const WHATSAPP_NUMBER = "917263028064";

export const flavors = [
  {
    id: 1,
    slug: "chocolate-bliss",
    name: "Chocolate Bliss",
    price: 299,
    image: chocolate,
    description: "Rich Belgian chocolate with fudge swirls.",
    category: "Chocolate",
    color: "#FFE2B5",
    badge: "Best Seller",
    size: "500g Tub",
  },
  {
    id: 2,
    slug: "vanilla-dream",
    name: "Vanilla Dream",
    price: 249,
    image: vanilla,
    description: "Classic Madagascar vanilla bean.",
    category: "Classic",
    color: "#FFD54A",
    badge: "New",
    size: "500g Tub",
  },
  {
    id: 3,
    slug: "red-velvet",
    name: "Red Velvet",
    price: 349,
    image: redVelvet,
    description: "Cream cheese frosting infused delight.",
    category: "Premium",
    color: "#FF5AAE",
    badge: "Premium",
    size: "500g Tub",
  },
  {
    id: 4,
    slug: "strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    price: 329,
    image: strawberry,
    description: "Creamy cheesecake with strawberry swirls.",
    category: "Fruit",
    color: "#FF6BAA",
    badge: "Popular",
    size: "500g Tub",
  },
  {
    id: 5,
    slug: "mint-choco-chip",
    name: "Mint Choco Chip",
    price: 319,
    image: mint,
    description: "Refreshing mint with chocolate flakes.",
    category: "Chocolate",
    color: "#89F04A",
    badge: "Fresh",
    size: "500g Tub",
  },
  {
    id: 6,
    slug: "blueberry-burst",
    name: "Blueberry Burst",
    price: 339,
    image: blueberry,
    description: "Fresh blueberries blended into creamy ice cream.",
    category: "Fruit",
    color: "#4FC3F7",
    badge: "New",
    size: "500g Tub",
  },
  {
    id: 7,
    slug: "mango-tango",
    name: "Mango Tango",
    price: 299,
    image: mango,
    description: "Sweet Alphonso mango goodness.",
    category: "Fruit",
    color: "#FFC928",
    badge: "Summer",
    size: "500g Tub",
  },
  {
    id: 8,
    slug: "caramel-crunch",
    name: "Caramel Crunch",
    price: 329,
    image: caramel,
    description: "Silky caramel with crunchy toffee bits.",
    category: "Premium",
    color: "#9C6ADE",
    badge: "Chef's Pick",
    size: "500g Tub",
  },
  {
    id: 9,
    slug: "cookies-and-cream",
    name: "Cookies & Cream",
    price: 319,
    image: cookies,
    description: "Loaded with crunchy chocolate cookies.",
    category: "Classic",
    color: "#6EE7F9",
    badge: "Popular",
    size: "500g Tub",
  },
  {
    id: 10,
    slug: "pistachio-delight",
    name: "Pistachio Delight",
    price: 359,
    image: pistachio,
    description: "Roasted pistachios in rich cream.",
    category: "Premium",
    color: "#8EF24B",
    badge: "Premium",
    size: "500g Tub",
  },
  {
    id: 11,
    slug: "coffee-mocha",
    name: "Coffee Mocha",
    price: 339,
    image: coffee,
    description: "Espresso blended with cocoa.",
    category: "Coffee",
    color: "#FFB347",
    badge: "Best Seller",
    size: "500g Tub",
  },
  {
    id: 12,
    slug: "cotton-candy",
    name: "Cotton Candy",
    price: 289,
    image: cottonCandy,
    description: "Sweet carnival-inspired cotton candy.",
    category: "Kids",
    color: "#FF70D9",
    badge: "Kids' Favorite",
    size: "500g Tub",
  },
  {
    id: 13,
    slug: "lemon-sorbet",
    name: "Lemon Sorbet",
    price: 269,
    image: lemon,
    description: "Refreshing citrus sorbet.",
    category: "Sorbet",
    color: "#EFFF5A",
    badge: "Dairy-Free",
    size: "500g Tub",
  },
  {
    id: 14,
    slug: "berry-blast",
    name: "Berry Blast",
    price: 309,
    image: berry,
    description: "Mixed berries with creamy yogurt.",
    category: "Fruit",
    color: "#FF4F81",
    badge: "Trending",
    size: "500g Tub",
  },
  {
    id: 15,
    slug: "hazelnut-crunch",
    name: "Hazelnut Crunch",
    price: 349,
    image: hazelnut,
    description: "Hazelnut cream with roasted nuts.",
    category: "Premium",
    color: "#C084FC",
    badge: "Premium",
    size: "500g Tub",
  },
  {
    id: 16,
    slug: "pineapple-paradise",
    name: "Pineapple Paradise",
    price: 289,
    image: pineapple,
    description: "Tropical pineapple flavor.",
    category: "Fruit",
    color: "#FDE047",
    badge: "Limited",
    size: "500g Tub",
  },
];

export function getFlavorBySlug(slug) {
  return flavors.find((f) => f.slug === slug);
}

export function getRelatedFlavors(currentId, limit = 4) {
  const current = flavors.find((f) => f.id === currentId);
  if (!current) return flavors.slice(0, limit);

  const sameCategory = flavors.filter(
    (f) => f.category === current.category && f.id !== currentId
  );
  const rest = flavors.filter(
    (f) => f.category !== current.category && f.id !== currentId
  );

  return [...sameCategory, ...rest].slice(0, limit);
}
