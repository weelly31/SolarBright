"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sun,
  Menu,
  Phone,
  Mail,
  MapPin,
  Zap,
  Shield,
  Award,
  ArrowRight,
  CheckCircle,
  Lightbulb,
  Battery,
  Leaf,
} from "lucide-react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
} from "@mui/material";

// Navigation items
const navigationItems = [
  { name: "Home", url: "/" },
  { name: "About", url: "/about" },
  { name: "Products", url: "/products" },
  { name: "Projects", url: "/projects" },
  { name: "Contact", url: "/contact" },
  { name: "Blog", url: "/blog" },
];

// Features & Benefits data
const features = [
  {
    icon: Sun,
    title: "Solar Powered",
    description: "100% renewable energy with advanced photovoltaic technology",
  },
  {
    icon: Shield,
    title: "Weather Resistant",
    description: "IP65 rated for all-weather durability and long-lasting performance",
  },
  {
    icon: Zap,
    title: "High Efficiency",
    description: "LED technology with up to 50,000 hours of reliable illumination",
  },
  {
    icon: Battery,
    title: "Long Battery Life",
    description: "Advanced lithium batteries for extended nighttime operation",
  },
];

const benefits = [
  "Zero electricity costs",
  "Easy installation",
  "Eco-friendly solution",
  "Low maintenance",
  "Government incentives available",
  "5-year warranty included",
];

export default function Layout() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* HEADER */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid #f3f4f6",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: "space-between", px: 0 }}>
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-yellow-400 rounded-lg flex items-center justify-center">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <div>
                <Typography variant="h6" sx={{ fontWeight: "bold", color: "#111" }}>
                  SolarBright
                </Typography>
                <Typography variant="caption" className="hidden sm:block text-gray-500">
                  Premium Solar Solutions
                </Typography>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <Box className="hidden md:flex space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.url}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    pathname === item.url ? "text-blue-600" : "text-gray-700"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </Box>

            {/* Mobile Menu Button */}
            <Box className="md:hidden">
              <IconButton onClick={toggleDrawer}>
                <Menu />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer}>
        <Box sx={{ width: 250, mt: 4 }}>
          <List>
            {navigationItems.map((item) => (
              <ListItem
                key={item.name}
                component={Link}
                href={item.url}
                onClick={toggleDrawer}
                sx={{
                  color: pathname === item.url ? "#2563eb" : "#374151",
                  "&:hover": { color: "#2563eb" },
                }}
              >
                <ListItemText primary={item.name} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* MAIN CONTENT (Homepage merged here) */}
      <main className="flex-1 overflow-hidden">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
          <div className="absolute inset-0 bg-black/20"></div>
          <Container maxWidth="lg" sx={{ position: "relative", py: 12 }}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <Typography variant="h2" sx={{ fontWeight: "bold" }}>
                  Illuminate Your World with <span className="text-yellow-400">Solar Power</span>
                </Typography>
                <Typography variant="h6" color="rgba(255,255,255,0.8)">
                  Premium solar lighting solutions for residential, commercial, and government
                  projects. Experience the future of sustainable illumination.
                </Typography>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    variant="contained"
                    sx={{ bgcolor: "#facc15", color: "#000", px: 4, py: 1.5 }}
                    endIcon={<ArrowRight />}
                    component={Link}
                    href="/products"
                  >
                    View Products
                  </Button>
                  <Button
                    variant="outlined"
                    sx={{ borderColor: "#fff", color: "#fff", px: 4, py: 1.5 }}
                    component={Link}
                    href="/contact"
                  >
                    Get Quote
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-r from-yellow-400/20 to-blue-500/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto">
                      <Lightbulb className="w-12 h-12 text-blue-900" />
                    </div>
                    <Typography variant="h5" fontWeight="bold">
                      Sustainable Lighting
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.8)">
                      Powered by Nature
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <Container maxWidth="lg">
            <div className="text-center mb-16">
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Why Choose Solar Lighting?
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Our advanced solar lighting systems combine cutting-edge technology with
                sustainable design for superior performance.
              </Typography>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  sx={{
                    border: "none",
                    boxShadow: 3,
                    transition: "0.3s",
                    "&:hover": { boxShadow: 6 },
                  }}
                >
                  <CardContent className="p-8 text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-yellow-400 rounded-2xl flex items-center justify-center mx-auto">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <Typography variant="h6">{feature.title}</Typography>
                    <Typography color="text.secondary">{feature.description}</Typography>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <Container maxWidth="lg">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div>
                  <Typography variant="h4" fontWeight="bold" gutterBottom>
                    Transform Your Space with Solar
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    Join thousands of satisfied customers who have made the switch to sustainable,
                    cost-effective solar lighting solutions.
                  </Typography>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
                <Button
                  variant="contained"
                  sx={{ bgcolor: "#2563eb", px: 4, py: 1.5 }}
                  endIcon={<ArrowRight />}
                  component={Link}
                  href="/about"
                >
                  Learn More About Us
                </Button>
              </div>

              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="h-32 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Award className="w-12 h-12 text-white" />
                    </div>
                    <div className="h-48 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center">
                      <Sun className="w-16 h-16 text-white" />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="h-48 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                      <Leaf className="w-16 h-16 text-white" />
                    </div>
                    <div className="h-32 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Zap className="w-12 h-12 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
          <Container maxWidth="lg" sx={{ textAlign: "center" }}>
            <div className="max-w-3xl mx-auto space-y-8">
              <Typography variant="h4" fontWeight="bold">
                Ready to Go Solar?
              </Typography>
              <Typography variant="h6" color="rgba(255,255,255,0.8)">
                Get a free consultation and custom quote for your solar lighting project. Our
                experts are ready to help you make the switch to sustainable energy.
              </Typography>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="contained"
                  sx={{ bgcolor: "#facc15", color: "#000", px: 4, py: 1.5 }}
                  component={Link}
                  href="/contact"
                >
                  Get Free Quote
                </Button>
                <Button
                  variant="outlined"
                  sx={{ borderColor: "#fff", color: "#fff", px: 4, py: 1.5 }}
                  component={Link}
                  href="/projects"
                >
                  View Our Work
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white mt-auto">
        <Container maxWidth="lg" className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-yellow-400 rounded-lg flex items-center justify-center">
                  <Sun className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">SolarBright</h2>
                  <p className="text-sm text-gray-400">Premium Solar Solutions</p>
                </div>
              </div>
              <p className="text-gray-300 max-w-md">
                Leading provider of high-quality solar lighting solutions for residential,
                commercial, and government projects. Illuminating your world sustainably.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                {navigationItems.slice(1).map((item) => (
                  <Link
                    key={item.name}
                    href={item.url}
                    className="block text-gray-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-300">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-300">info@solarbright.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-300">123 Solar St, Green City</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SolarBright. All rights reserved.</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
