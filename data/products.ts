export type Product = {
  id: number;
  name: string;
  price: string;
  priceNumeric: number;
  image: string;
  description: string;
  material: string;
  sizes: string[];
  category: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Simple White Shirt",
    price: "3,500 ETB",
    priceNumeric: 3500,
    image: "/images/product-1.jpg",
    description: "A crisp, minimalist white shirt crafted from premium cotton. Designed for effortless layering and timeless appeal.",
    material: "100% Organic Cotton",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Tops",
  },
  {
    id: 2,
    name: "Minimal Black Hoodie",
    price: "4,000 ETB",
    priceNumeric: 4000,
    image: "/images/product-2.jpg",
    description: "An oversized black hoodie with a relaxed silhouette. Heavyweight French terry for lasting comfort.",
    material: "100% Heavyweight Cotton",
    sizes: ["S", "M", "L", "XL"],
    category: "Outerwear",
  },
  {
    id: 3,
    name: "Classic Beige Pants",
    price: "5,500 ETB",
    priceNumeric: 5500,
    image: "/images/product-3.jpg",
    description: "Tailored beige trousers with a straight-leg cut. A versatile foundation for any wardrobe.",
    material: "100% Linen Blend",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Bottoms",
  },
  {
    id: 4,
    name: "Oversized Cotton Tees",
    price: "2,000 ETB",
    priceNumeric: 2000,
    image: "/images/product-4.jpg",
    description: "Ultra-soft oversized t-shirt with a relaxed drop-shoulder fit. Your everyday essential.",
    material: "100% Premium Cotton",
    sizes: ["S", "M", "L", "XL"],
    category: "Tops",
  },
  {
    id: 5,
    name: "Relaxed Fit Jacket",
    price: "6,500 ETB",
    priceNumeric: 6500,
    image: "/images/product-5.jpg",
    description: "An unstructured relaxed-fit jacket in a neutral tone. Clean lines, minimal construction.",
    material: "Wool-Cotton Blend",
    sizes: ["S", "M", "L", "XL"],
    category: "Outerwear",
  },
  {
    id: 6,
    name: "Neutral Knit Sweater",
    price: "4,800 ETB",
    priceNumeric: 4800,
    image: "/images/product-6.jpg",
    description: "A fine-gauge knit sweater with a relaxed neckline. Soft, light, and endlessly wearable.",
    material: "100% Merino Wool",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Tops",
  },
  {
    id: 7,
    name: "Tailored Black Trousers",
    price: "4,200 ETB",
    priceNumeric: 4200,
    image: "/images/tailore-black-trousers.jpeg",
    description: "Streamlined black trousers with a modern straight-leg cut. A refined essential for both casual and elevated looks.",
    material: "Wool-Polyester Blend",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Bottoms",
  },
  {
    id: 8,
    name: "Ivory Linen Blouse",
    price: "3,200 ETB",
    priceNumeric: 3200,
    image: "/images/Ivory-linen-blouse.jpeg",
    description: "An airy ivory blouse crafted from premium linen. Relaxed fit with a delicate drape for effortless warmth.",
    material: "100% European Linen",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Tops",
  },
  {
    id: 9,
    name: "Camel Wool Coat",
    price: "8,500 ETB",
    priceNumeric: 8500,
    image: "/images/camel-wool-coat.jpeg",
    description: "A timeless camel coat in pure wool. Clean lines, notched lapels, and a relaxed fit that transcends seasons.",
    material: "100% Virgin Wool",
    sizes: ["S", "M", "L", "XL"],
    category: "Outerwear",
  },
  {
    id: 10,
    name: "Classic Collar Canvas Jacket",
    price: "5,500 ETB",
    priceNumeric: 5500,
    image: "/images/Classic-Collar-Canvas-Jacket.jpeg",
    description: "A structured canvas jacket with a classic collar. Durable, timeless, and built to last.",
    material: "100% Heavyweight Cotton Canvas",
    sizes: ["S", "M", "L", "XL"],
    category: "Outerwear",
  },
  {
    id: 11,
    name: "Wool Cardigan",
    price: "4,500 ETB",
    priceNumeric: 4500,
    image: "/images/wool-cardigan.jpeg",
    description: "A cozy wool cardigan with a relaxed fit. Ribbed cuffs and hem for a classic finish.",
    material: "100% Lambswool",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Tops",
  },
  {
    id: 12,
    name: "Vintage Leather Jacket",
    price: "7,500 ETB",
    priceNumeric: 7500,
    image: "/images/Vintage-leather-jacket.jpeg",
    description: "A timeless vintage leather jacket with a worn-in feel. Clean lines and effortless edge.",
    material: "100% Genuine Leather",
    sizes: ["S", "M", "L", "XL"],
    category: "Outerwear",
  },
];

export default products;

export const categories = [...new Set(products.map((p) => p.category))];
