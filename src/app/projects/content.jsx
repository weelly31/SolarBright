"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Home, Building, Wrench, Star } from "lucide-react";

// Example categories
const categories = [
  { id: "all", name: "All Projects", icon: Star },
  { id: "residential", name: "Residential", icon: Home },
  { id: "commercial", name: "Commercial", icon: Building },
  { id: "maintenance", name: "Maintenance", icon: Wrench }
];

// Example project data
const projects = [
  {
    id: 1,
    title: "Solar Panel Installation",
    category: "residential",
    image: "/img/panel-installation.png",
    description: "Efficient solar panel setup for residential use."
  },
  {
    id: 2,
    title: "Commercial Solar Farm",
    category: "commercial",
    image: "/img/project2.png",
    description: "Large-scale commercial solar farm project."
  },
  {
    id: 3,
    title: "Maintenance Service",
    category: "maintenance",
    image: "/img/project3.jpg",
    description: "Routine maintenance for optimal solar efficiency."
  },
  {
    id: 4,
    title: "Eco Home Solar Upgrade",
    category: "residential",
    image: "/img/project4.jpg",
    description: "Modern home upgraded with high-efficiency panels."
  }
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <div className="w-full px-4 py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">Our Projects</h2>

      {/* Tabs List */}
      <div className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12 border rounded-lg overflow-hidden">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTab(category.id)}
            className={`flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-all ${
              activeTab === category.id
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            <category.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{category.name}</span>
            <span className="sm:hidden">{category.name.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="grid lg:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
          >
            <div className="relative w-full h-48">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <Link
                href={`/projects/${project.id}`} // <-- Changed from "to" to "href"
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
