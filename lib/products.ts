export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Electronics" | "Clothing" | "Home";
  image: string;
};

export const products: Product[] = [
  {
    id: "running-shoes",
    name: "Running Shoes",
    price: 99,
    category: "Clothing",
    image: "/products/running-shoes.png",
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 199,
    category: "Electronics",
    image: "/products/wireless-headphones.png",
  },
  {
    id: "backpack",
    name: "Backpack",
    price: 129,
    category: "Clothing",
    image: "/products/backpack.png",
  },
  {
    id: "smartwatch",
    name: "Smartwatch",
    price: 249,
    category: "Electronics",
    image: "/products/smartwatch.png",
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    price: 149,
    category: "Clothing",
    image: "/products/sunglasses.png",
  },
  {
    id: "digital-camera",
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    image: "/products/digital-camera.png",
  },
  {
    id: "t-shirt",
    name: "T-shirt",
    price: 29,
    category: "Clothing",
    image: "/products/t-shirt.png",
  },
  {
    id: "smartphone",
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    image: "/products/smartphone.png",
  },
  {
    id: "portable-speaker",
    name: "Portable Speaker",
    price: 79,
    category: "Electronics",
    image: "/products/portable-speaker.png",
  },
  {
    id: "ceramic-lamp",
    name: "Ceramic Table Lamp",
    price: 89,
    category: "Home",
    image: "/products/ceramic-lamp.png",
  },
];
