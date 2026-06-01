import React, { useState } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "AgriDrone X200",
    description:
      "A high-precision agricultural drone designed for crop monitoring, spraying pesticides, and analyzing soil health. Equipped with HD multispectral cameras and AI-powered mapping.",
    price: "$3,499",
    image: "/drone.png",
    category: "Drones",
  },
  {
    id: 2,
    name: "HydroGrow Pro Kit",
    description:
      "Complete indoor hydroponic system for modern farming. Includes LED grow lights, nutrient delivery system, and automated water circulation. Perfect for leafy greens and herbs.",
    price: "$1,299",
    image: "/biophos.png",
    category: "Kits",
  },
  {
    id: 3,
    name: "SoilSense Smart Sensor",
    description:
      "Wireless soil monitoring device that measures moisture, pH, and nutrient levels in real time. Syncs with a mobile app for data insights and irrigation scheduling.",
    price: "$249",
    image: "/fertilizers.png",
    category: "Accessories",
  },
  {
    id: 4,
    name: "Hybrid Maize Seeds (GoldenYield 201)",
    description:
      "High-yield hybrid maize variety with strong disease resistance. Suitable for all soil types, fast growth cycle of 110 days.",
    price: "$75 (25kg bag)",
    image: "/herbicides.png",
    category: "Seeds",
  },
  {
    id: 5,
    name: "Organic Tomato Seeds (RedHarvest F1)",
    description:
      "Premium quality tomato seeds producing uniform, red, juicy tomatoes. Resistant to common tomato pests.",
    price: "$18 (100g pack)",
    image: "/insectidie.png",
    category: "Seeds",
  },
  {
    id: 6,
    name: "Wheat Seeds (AgriStrong 509)",
    description:
      "Improved wheat seed with excellent grain quality and drought tolerance. Best for commercial farming.",
    price: "$60 (50kg bag)",
    image: "/kit.png",
    category: "Seeds",
  },
  {
    id: 7,
    name: "GreenGrow Organic Fertilizer",
    description:
      "100% organic fertilizer blend rich in nitrogen, phosphorus, and potassium. Enhances soil health naturally.",
    price: "$59 (10kg pack)",
    image: "/liquid ferilizer.png",
    category: "Fertilizers",
  },
  {
    id: 8,
    name: "AgriBoost NPK 20-20-20",
    description:
      "Balanced chemical fertilizer designed for fruits, vegetables, and cereals. Ensures faster growth and better yield.",
    price: "$42 (5kg pack)",
    image: "/maze seed.png",
    category: "Fertilizers",
  },
  {
    id: 9,
    name: "BioPhos Liquid Fertilizer",
    description:
      "Liquid bio-fertilizer that improves root strength and boosts phosphorus uptake for stronger plants.",
    price: "$29 (1L bottle)",
    image: "/planter.png",
    category: "Fertilizers",
  },
  {
    id: 10,
    name: "CropShield Insecticide (EcoSafe)",
    description:
      "Eco-friendly pest control spray effective against aphids, whiteflies, and caterpillars. Safe for organic farming.",
    price: "$35 (500ml bottle)",
    image: "/tomato.png",
    category: "Insecticides",
  },
  {
    id: 11,
    name: "WeedAway Herbicide (UltraClean)",
    description:
      "Selective herbicide for controlling weeds in maize, wheat, and rice fields without harming crops.",
    price: "$55 (1L bottle)",
    image: "/wheat seed.png",
    category: "Herbicides",
  },
  {
    id: 12,
    name: "BioNeem Oil",
    description:
      "Natural pest repellent derived from neem seeds. Protects plants from over 200 types of pests.",
    price: "$25 (1L bottle)",
    image: "/neem oil.png",
    category: "Insecticides",
  },
  {
    id: 13,
    name: "Smart Irrigation Kit",
    description:
      "Automatic drip irrigation system with timer, soil moisture sensors, and water-saving technology.",
    price: "$199",
    image: "/tank.png",
    category: "Accessories",
  },
  {
    id: 14,
    name: "Handheld Crop Sprayer (5L)",
    description:
      "Durable, easy-to-use manual sprayer for pesticides, fertilizers, and foliar sprays.",
    price: "$49",
    image: "/sprayer.png",
    category: "Accessories",
  },
  {
    id: 15,
    name: "Mini Seed Planter",
    description:
      "Lightweight hand-operated seed planting tool for small to medium farms. Saves time and reduces seed wastage.",
    price: "$129",
    image: "/smart irrigation kit.png",
    category: "Accessories",
  },
];

const categories = ["All", "Drones", "Accessories", "Kits", "Seeds", "Fertilizers", "Insecticides", "Herbicides"];

const ProductPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#f5f5dc] flex">
      {/* Sidebar */}
      <aside
        className="sticky top-20 self-start 
        h-[100vh] w-64 bg-[#f5f5dc]  
         hidden md:flex flex-col p-6 rounded-md"
      >
        <h2 className="text-2xl font-bold text-leher-green mb-6">Categories</h2>
        <ul className="space-y-3 overflow-y-auto">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setSelectedCategory(cat)}
                className={`block w-full text-left px-4 py-2 rounded-md font-medium transition ${
                  selectedCategory === cat
                    ? "bg-leher-green text-white"
                    : "text-leher-green hover:bg-leher-accent/30"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* ✅ Main Content */}
      <main className="flex-1 md:ml-6 py-20">
        <div className="container mx-auto px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-6xl md:text-5xl font-extrabold mb-4 text-leher-green">
              Our Products
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              Transforming farming with modern innovations that{" "}
              <span className="font-semibold text-leher-dark">
                save time, increase yield, and protect the planet
              </span>
              .
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col"
              >
                {/* Image */}
                <img
  src={product.image}
  alt={product.name}
  className="w-full h-72 object-fit"
/>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-xl font-semibold text-leher-dark text-center">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-slate-600 text-sm text-center flex-1">
                    {product.description}
                  </p>
                  <p className="mt-3 text-lg font-bold text-leher-green text-center">
                    {product.price}
                  </p>

                  {/* ✅ Button Always Bottom */}
                  <div className="mt-auto text-center">
                    <Link to={`/products/${product.id}`}>
                      <button className="mt-4 inline-block bg-leher-green text-white py-2 px-6 rounded-full shadow hover:bg-leher-accent transition">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;
