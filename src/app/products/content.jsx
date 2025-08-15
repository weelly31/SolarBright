"use client"

import React, { useState } from "react";
import {
  Sun,
  Battery,
  Zap,
  Shield,
  Clock,
  Lightbulb,
  Home,
  Building,
  Star
} from "lucide-react";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const products = [
    {
      id: 1,
      name: "SolarPath Pro",
      category: "residential",
      price: "$299",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
      rating: 4.8,
      features: ["20W LED", "6000mAh Battery", "Motion Sensor", "IP65 Waterproof"],
      specs: {
        power: "20W LED",
        battery: "6000mAh Lithium",
        runtime: "12+ hours",
        charging: "6-8 hours sunlight",
        warranty: "5 years"
      }
    },
    {
      id: 2,
      name: "CommercialBright 50",
      category: "commercial",
      price: "$899",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop",
      rating: 4.9,
      features: ["50W LED", "15000mAh Battery", "Smart Controls", "All-Weather"],
      specs: {
        power: "50W LED",
        battery: "15000mAh Lithium",
        runtime: "14+ hours",
        charging: "5-7 hours sunlight",
        warranty: "7 years"
      }
    },
    {
      id: 3,
      name: "StreetMaster 100",
      category: "commercial",
      price: "$1,299",
      image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=300&fit=crop",
      rating: 4.7,
      features: ["100W LED", "20000mAh Battery", "Remote Control", "Dusk-to-Dawn"],
      specs: {
        power: "100W LED",
        battery: "20000mAh Lithium",
        runtime: "16+ hours",
        charging: "4-6 hours sunlight",
        warranty: "10 years"
      }
    },
    {
      id: 4,
      name: "GardenGlow Mini",
      category: "residential",
      price: "$89",
      image: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=300&fit=crop",
      rating: 4.6,
      features: ["5W LED", "2000mAh Battery", "Decorative Design", "Easy Install"],
      specs: {
        power: "5W LED",
        battery: "2000mAh Lithium",
        runtime: "10+ hours",
        charging: "8 hours sunlight",
        warranty: "3 years"
      }
    },
    {
      id: 5,
      name: "FloodForce 200",
      category: "commercial",
      price: "$2,199",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
      rating: 4.9,
      features: ["200W LED", "40000mAh Battery", "360° Coverage", "Industrial Grade"],
      specs: {
        power: "200W LED",
        battery: "40000mAh Lithium",
        runtime: "20+ hours",
        charging: "3-5 hours sunlight",
        warranty: "10 years"
      }
    },
    {
      id: 6,
      name: "HomeBright Deluxe",
      category: "residential",
      price: "$449",
      image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop",
      rating: 4.8,
      features: ["30W LED", "10000mAh Battery", "App Control", "Modern Design"],
      specs: {
        power: "30W LED",
        battery: "10000mAh Lithium",
        runtime: "15+ hours",
        charging: "5-7 hours sunlight",
        warranty: "5 years"
      }
    }
  ];

  const categories = [
    { id: "all", name: "All Products", icon: Lightbulb },
    { id: "residential", name: "Residential", icon: Home },
    { id: "commercial", name: "Commercial", icon: Building }
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="text-blue-600">Solar Products</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of premium solar lighting solutions,
            engineered for durability, efficiency, and exceptional performance.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12 space-x-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border ${
                  selectedCategory === category.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{category.name}</span>
                <span className="sm:hidden">{category.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group rounded-lg bg-white"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center bg-green-500 text-white px-2 py-1 text-xs rounded-full">
                      <Star className="w-3 h-3 mr-1" />
                      {product.rating}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {product.name}
                      </h3>
                      <span className="inline-block mt-1 px-2 py-1 text-xs border rounded capitalize">
                        {product.category}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">
                      {product.price}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {product.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 text-sm text-gray-600"
                      >
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 pt-4 border-t">
                    <h4 className="font-semibold text-gray-900">Specifications</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-blue-600" />
                        <span>{product.specs.power}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Battery className="w-4 h-4 text-green-600" />
                        <span>{product.specs.battery}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-orange-600" />
                        <span>{product.specs.runtime}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-purple-600" />
                        <span>{product.specs.warranty}</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg mt-6">
                    Request Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Our Products Stand Out
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every SolarBright product is designed with cutting-edge technology
              and built to exceed industry standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto">
                <Sun className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Advanced Solar Technology
              </h3>
              <p className="text-gray-600">
                High-efficiency monocrystalline solar panels with maximum energy
                conversion rates.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto">
                <Battery className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Long-Lasting Batteries
              </h3>
              <p className="text-gray-600">
                Premium lithium-ion batteries designed for extended lifespan and
                reliable performance.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Weather Resistant
              </h3>
              <p className="text-gray-600">
                IP65+ rated protection against harsh weather conditions and
                environmental factors.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
