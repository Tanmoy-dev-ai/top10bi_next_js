import gamepad from "@assets/Gamepad.png";
import keyboard from "@assets/Keyboard.png";
import monitor from "@assets/Monitor.png";
import chair from "@assets/Chair.png";
import coat from "@assets/Shirt.png";
import bag from "@assets/bag.png";
import cpuCooler from "@assets/cpucooler.png";
import bookshelf from "@assets/bookshelf.png";
import dogFood from "@assets/Breed_dry_dog_food.png";
import camera from "@assets/DSLR_Camera.png";
import gamingLaptop from "@assets/Gaming_laptop.png";
import curology from "@assets/Curology_product.png";

export const products = [
  {
    name: "Havic HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
    image: gamepad,
    category: "Gaming",
    description:
      "A responsive wired gamepad built for comfortable, accurate play.",
  },
  {
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
    image: keyboard,
    category: "Gaming",
    description: "A compact wired keyboard with crisp, reliable keystrokes.",
  },
  {
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
    image: monitor,
    category: "Gaming",
    description:
      "A vivid IPS display that keeps every game and workspace sharp.",
  },
  {
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    rating: 4.5,
    reviews: 99,
    image: chair,
    category: "Home & Lifestyle",
    description:
      "An ergonomic chair made for calm, comfortable daily sessions.",
  },
  {
    name: "The north coat",
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
    image: coat,
    category: "Fashion",
    description:
      "A warm, structured coat for an effortless cold-weather layer.",
  },
  {
    name: "Gucci duffle bag",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 65,
    image: bag,
    category: "Fashion",
    description: "A roomy duffle bag with a polished, travel-ready finish.",
  },
  {
    name: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    rating: 5,
    reviews: 65,
    image: cpuCooler,
    category: "Gaming",
    description: "High-performance liquid cooling with a vivid RGB finish.",
  },
  {
    name: "Small BookShelf",
    price: 360,
    rating: 5,
    reviews: 65,
    image: bookshelf,
    category: "Home & Lifestyle",
    description:
      "A compact bookshelf that brings order to your favourite reads.",
  },
  {
    name: "Breed Dry Dog Food",
    price: 100,
    rating: 3,
    reviews: 35,
    image: dogFood,
    category: "Groceries & Pets",
    description: "Balanced dry food made to support your dog every day.",
  },
  {
    name: "CANON EOS DSLR Camera",
    price: 360,
    oldPrice: 400,
    rating: 4,
    reviews: 95,
    image: camera,
    category: "Electronics",
    description:
      "A versatile DSLR camera for detailed stills and everyday shooting.",
  },
  {
    name: "ASUS FHD Gaming Laptop",
    price: 700,
    rating: 5,
    reviews: 325,
    image: gamingLaptop,
    category: "Gaming",
    description: "A capable gaming laptop for smooth play wherever you are.",
  },
  {
    name: "Curology Product Set",
    price: 500,
    rating: 4,
    reviews: 145,
    image: curology,
    category: "Health & Beauty",
    description: "A simple skincare set designed for a consistent routine.",
  },
];
