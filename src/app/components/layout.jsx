"use client";
import React from "react";
import { usePathname } from "next/navigation";
import {
  AppBar, Toolbar, IconButton, Drawer, List, ListItem, ListItemText, Container, Box, Typography
} from "@mui/material";
import Link from "next/link";
import { Sun, Menu, Phone, Mail, MapPin } from "lucide-react";

const navigationItems = [
  { name: "Home", url: "/" },
  { name: "About", url: "/about" },
  { name: "Products", url: "/products" },
  { name: "Projects", url: "/projects" },
  { name: "Contact", url: "/contact" },
  { name: "Blog", url: "/blog" },
];

export default function Layout({ children }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  return (
    <div className="min-h-screen flex flex-col">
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
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-yellow-400 rounded-lg flex items-center justify-center">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <div>
                <Typography variant="h6" className="font-bold text-gray-900">
                  SolarBright
                </Typography>
                <Typography variant="caption" className="hidden sm:block text-gray-500">
                  Premium Solar Solutions
                </Typography>
              </div>
            </Link>

            {/* Desktop Nav */}
            <Box className="hidden md:flex space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.url}
                  className={`text-sm font-medium hover:text-blue-600 ${
                    pathname === item.url ? "text-blue-600" : "text-gray-700"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </Box>

            {/* Mobile Menu */}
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

      {/* MAIN CONTENT */}
      <main className="flex-1">{children}</main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white mt-auto">
        <Container maxWidth="lg" className="py-12">
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SolarBright. All rights reserved.</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
