import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Button as MuiButton,
  Chip,
  Box,
} from "@mui/material";
import ArrowRight from "@mui/icons-material/ArrowForward";
import Lightbulb from "@mui/icons-material/Lightbulb";
import Zap from "@mui/icons-material/FlashOn";
import Shield from "@mui/icons-material/Security";
import Sun from "@mui/icons-material/WbSunny";
import Battery from "@mui/icons-material/BatteryChargingFull";
import Calendar from "@mui/icons-material/CalendarToday";
import User from "@mui/icons-material/Person";
import Clock from "@mui/icons-material/AccessTime";

export default function Blog() {
  const featuredPost = {
    id: 1,
    title: "The Complete Guide to Solar Street Lighting in 2024",
    excerpt:
      "Everything you need to know about choosing, installing, and maintaining solar street lighting systems for maximum efficiency and cost savings.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop",
    author: "Sarah Mitchell",
    date: "December 15, 2024",
    readTime: "8 min read",
    category: "Installation Guide",
  };

  const blogPosts = [
    {
      id: 2,
      title: "5 Benefits of LED Solar Lighting for Your Business",
      excerpt:
        "Discover how LED solar lighting can reduce costs, improve security, and enhance your company's sustainability profile.",
      image:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop",
      author: "Mike Johnson",
      date: "December 12, 2024",
      readTime: "5 min read",
      category: "Business",
      icon: <Zap fontSize="small" />,
    },
    {
      id: 3,
      title: "How to Calculate ROI on Solar Lighting Projects",
      excerpt:
        "A step-by-step guide to determining the return on investment for your solar lighting installation.",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
      author: "Lisa Chen",
      date: "December 10, 2024",
      readTime: "6 min read",
      category: "Finance",
      icon: <Battery fontSize="small" />,
    },
    {
      id: 4,
      title: "Winter Solar Lighting: Performance Tips & Tricks",
      excerpt:
        "Learn how to optimize your solar lighting system performance during the winter months.",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop",
      author: "David Park",
      date: "December 8, 2024",
      readTime: "4 min read",
      category: "Maintenance",
      icon: <Sun fontSize="small" />,
    },
    {
      id: 5,
      title: "Smart Solar Lighting: IoT Integration Guide",
      excerpt:
        "Explore the latest in smart solar lighting technology and how IoT can enhance your lighting system.",
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
      author: "Emma Rodriguez",
      date: "December 5, 2024",
      readTime: "7 min read",
      category: "Technology",
      icon: <Lightbulb fontSize="small" />,
    },
    {
      id: 6,
      title: "Environmental Impact of Solar vs Traditional Lighting",
      excerpt:
        "Compare the environmental benefits of solar lighting against conventional electrical systems.",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=250&fit=crop",
      author: "Tom Wilson",
      date: "December 3, 2024",
      readTime: "5 min read",
      category: "Environment",
      icon: <Box fontSize="small">🌿</Box>, // leaf emoji instead of Eco icon
    },
    {
      id: 7,
      title: "Solar Lighting Security Features and Benefits",
      excerpt:
        "How motion sensors, cameras, and smart controls enhance security with solar lighting systems.",
      image:
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop",
      author: "Rachel Green",
      date: "November 30, 2024",
      readTime: "6 min read",
      category: "Security",
      icon: <Shield fontSize="small" />,
    },
  ];

  const categories = [
    { name: "All", count: 25 },
    { name: "Installation Guide", count: 8 },
    { name: "Business", count: 6 },
    { name: "Technology", count: 5 },
    { name: "Maintenance", count: 4 },
    { name: "Environment", count: 2 },
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20 text-center">
        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Solar Lighting <span className="text-blue-600">Insights</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Expert tips, industry insights, and practical guides to help you make
          the most of your solar lighting investment.
        </p>
      </section>

      {/* Featured Post */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <Chip label="Featured Article" className="!bg-yellow-500 !text-black mb-4" />
        <h2 className="text-3xl font-bold mb-6">Latest Insights</h2>
        <Card className="shadow-2xl overflow-hidden">
          <div className="lg:flex">
            <CardMedia
              component="img"
              image={featuredPost.image}
              alt={featuredPost.title}
              className="lg:w-1/2 h-64 lg:h-auto object-cover"
            />
            <CardContent className="lg:w-1/2 p-8 space-y-6">
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <User fontSize="small" /> {featuredPost.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar fontSize="small" /> {featuredPost.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock fontSize="small" /> {featuredPost.readTime}
                </span>
              </div>
              <Chip label={featuredPost.category} variant="outlined" />
              <h3 className="text-3xl font-bold">{featuredPost.title}</h3>
              <p className="text-gray-600">{featuredPost.excerpt}</p>
              <MuiButton variant="contained" color="primary" endIcon={<ArrowRight />}>
                Read Full Article
              </MuiButton>
            </CardContent>
          </div>
        </Card>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 lg:flex lg:space-x-12">
          {/* Posts */}
          <div className="lg:w-3/4 grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="shadow-lg hover:shadow-xl transition">
                <div className="relative">
                  <CardMedia
                    component="img"
                    image={post.image}
                    alt={post.title}
                    className="h-48 object-cover"
                  />
                  <Chip
                    label={post.category}
                    className="!absolute top-4 left-4 !bg-blue-600 !text-white"
                  />
                </div>
                <CardContent className="space-y-4">
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User fontSize="small" /> {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar fontSize="small" /> {post.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">{post.title}</h3>
                  <p className="text-gray-600">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock fontSize="small" /> {post.readTime}
                    </span>
                    <MuiButton variant="outlined" size="small">
                      Read More
                    </MuiButton>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/4 mt-12 lg:mt-0 space-y-8">
            {/* Categories */}
            <Card className="shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((cat, i) => (
                  <div
                    key={i}
                    className="flex justify-between hover:text-blue-600 cursor-pointer"
                  >
                    <span>{cat.name}</span>
                    <span className="text-gray-400 text-sm">({cat.count})</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Newsletter */}
            <Card className="shadow-lg p-6 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
              <h3 className="text-lg font-bold mb-2">Stay Updated</h3>
              <p className="text-black text-sm mb-4">
                Get the latest solar lighting tips and industry news delivered
                to your inbox.
              </p>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-3 py-2 rounded text-gray-900 text-sm mb-3"
              />
              <MuiButton
                variant="contained"
                fullWidth
                sx={{ backgroundColor: "#facc15", color: "#000" }}
              >
                Subscribe
              </MuiButton>
            </Card>

            {/* Tags */}
            <Card className="shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Solar LED",
                  "Energy Savings",
                  "Installation",
                  "Maintenance",
                  "ROI",
                  "Smart Lighting",
                  "Sustainability",
                  "Security",
                ].map((tag, i) => (
                  <Chip key={i} label={tag} variant="outlined" />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
