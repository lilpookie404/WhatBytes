export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Electronics" | "Clothing" | "Home";
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: "running-shoes",
    name: "Running Shoes",
    price: 99,
    category: "Clothing",
    image: "/products/running-shoes.png",
    description: "Running shoes for everyday training and casual wear.",
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 199,
    category: "Electronics",
    image: "/products/wireless-headphones.png",
    description: "Wireless headphones for everyday listening.",
  },
  {
    id: "backpack",
    name: "Backpack",
    price: 129,
    category: "Clothing",
    image: "/products/backpack.png",
    description: "A practical backpack for carrying daily essentials.",
  },
  {
    id: "smartwatch",
    name: "Smartwatch",
    price: 249,
    category: "Electronics",
    image: "/products/smartwatch.png",
    description: "A smartwatch to keep your daily routine close at hand.",
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    price: 149,
    category: "Clothing",
    image: "/products/sunglasses.png",
    description: "Sunglasses for a simple, everyday finish.",
  },
  {
    id: "digital-camera",
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    image: "/products/digital-camera.png",
    description: "Capture everyday scenes with this digital camera.",
  },
  {
    id: "t-shirt",
    name: "T-shirt",
    price: 29,
    category: "Clothing",
    image: "/products/t-shirt.png",
    description: "A T-shirt designed as an easy everyday layer.",
  },
  {
    id: "smartphone",
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    image: "/products/smartphone.png",
    description: "A smartphone for staying connected through the day.",
  },
  {
    id: "portable-speaker",
    name: "Portable Speaker",
    price: 79,
    category: "Electronics",
    image: "/products/portable-speaker.png",
    description: "A portable speaker for listening at home or on the move.",
  },
  {
    id: "ceramic-lamp",
    name: "Ceramic Table Lamp",
    price: 89,
    category: "Home",
    image: "/products/ceramic-lamp.png",
    description: "A ceramic table lamp for adding light to a room.",
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
