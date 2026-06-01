import React from "react";
import { useParams, Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "AgriDrone X200",
    description:
      "A high-precision agricultural drone designed for crop monitoring, spraying pesticides, and analyzing soil health. Equipped with HD multispectral cameras and AI-powered mapping.",
    price: "$3,499",
    image: "/drone.png",
  },
  {
    id: 2,
    name: "HydroGrow Pro Kit",
    description:
      "Complete indoor hydroponic system for modern farming. Includes LED grow lights, nutrient delivery system, and automated water circulation. Perfect for leafy greens and herbs.",
    price: "$1,299",
    image: "/biophos.png",
  },
  {
    id: 3,
    name: "SoilSense Smart Sensor",
    description:
      "Wireless soil monitoring device that measures moisture, pH, and nutrient levels in real time. Syncs with a mobile app for data insights and irrigation scheduling.",
    price: "$249",
    image: "/fertilizers.png",
  },
  {
    id: 4,
    name: "Hybrid Maize Seeds (GoldenYield 201)",
    description:
      "High-yield hybrid maize variety with strong disease resistance. Suitable for all soil types, fast growth cycle of 110 days.",
    price: "$75 (25kg bag)",
    image: "/herbicides.png",
  },
  {
    id: 5,
    name: "Organic Tomato Seeds (RedHarvest F1)",
    description:
      "Premium quality tomato seeds producing uniform, red, juicy tomatoes. Resistant to common tomato pests.",
    price: "$18 (100g pack)",
    image: "/insectidie.png",
  },
  {
    id: 6,
    name: "Wheat Seeds (AgriStrong 509)",
    description:
      "Improved wheat seed with excellent grain quality and drought tolerance. Best for commercial farming.",
    price: "$60 (50kg bag)",
    image: "/kit.png",
  },
  {
    id: 7,
    name: "GreenGrow Organic Fertilizer",
    description:
      "100% organic fertilizer blend rich in nitrogen, phosphorus, and potassium. Enhances soil health naturally.",
    price: "$59 (10kg pack)",
    image: "/liquid ferilizer.png",
  },
  {
    id: 8,
    name: "AgriBoost NPK 20-20-20",
    description:
      "Balanced chemical fertilizer designed for fruits, vegetables, and cereals. Ensures faster growth and better yield.",
    price: "$42 (5kg pack)",
    image: "/maze seed.png",
  },
  {
    id: 9,
    name: "BioPhos Liquid Fertilizer",
    description:
      "Liquid bio-fertilizer that improves root strength and boosts phosphorus uptake for stronger plants.",
    price: "$29 (1L bottle)",
    image: "/planter.png",
  },
  {
    id: 10,
    name: "CropShield Insecticide (EcoSafe)",
    description:
      "Eco-friendly pest control spray effective against aphids, whiteflies, and caterpillars. Safe for organic farming.",
    price: "$35 (500ml bottle)",
    image: "/tomato.png",
  },
  {
    id: 11,
    name: "WeedAway Herbicide (UltraClean)",
    description:
      "Selective herbicide for controlling weeds in maize, wheat, and rice fields without harming crops.",
    price: "$55 (1L bottle)",
    image: "/wheat seed.png",
  },
  {
    id: 12,
    name: "BioNeem Oil",
    description:
      "Natural pest repellent derived from neem seeds. Protects plants from over 200 types of pests.",
    price: "$25 (1L bottle)",
    image: "/neem oil.png",
  },
  {
    id: 13,
    name: "Smart Irrigation Kit",
    description:
      "Automatic drip irrigation system with timer, soil moisture sensors, and water-saving technology.",
    price: "$199",
    image: "/tank.png",
  },
  {
    id: 14,
    name: "Handheld Crop Sprayer (5L)",
    description:
      "Durable, easy-to-use manual sprayer for pesticides, fertilizers, and foliar sprays.",
    price: "$49",
    image: "/sprayer.png",
  },
  {
    id: 15,
    name: "Mini Seed Planter",
    description:
      "Lightweight hand-operated seed planting tool for small to medium farms. Saves time and reduces seed wastage.",
    price: "$129",
    image: "/smart irrigation kit.png",
  },
];

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5dc]">
        <p className="text-xl text-red-600">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#f5f5dc] min-h-screen py-20">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/products" className="text-leher-green hover:underline font-bold">
          ← Back to Products
        </Link>

        {/* Product Detail */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="flex justify-center">
            <div className="w-full max-w-md h-96 bg-white rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-6"
              />
            </div>
          </div>

          {/* Right Details */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-leher-green">
              {product.name}
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl">
              {product.description}
            </p>
            <p className="mt-6 text-2xl font-bold text-leher-green">
              {product.price}
            </p>

            {/* Buy Now → Payment Page */}
            <Link to={`/products/${product.id}/payment`}>
              <button className="mt-6 bg-leher-green text-white py-3 px-8 rounded-full font-semibold shadow hover:bg-green-700 transition">
                Buy Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
