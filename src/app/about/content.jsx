"use client"

import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import {
  Target,
  Eye,
  Users,
  Award,
  Calendar,
  Lightbulb,
  Heart,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Continuously advancing solar lighting technology for better performance and efficiency.",
    },
    {
      icon: Heart,
      title: "Sustainability",
      description:
        "Committed to reducing carbon footprint through renewable energy solutions.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description:
        "Dedicated to providing exceptional service and tailored solar solutions.",
    },
    {
      icon: Award,
      title: "Quality",
      description:
        "Premium products with rigorous testing and industry-leading warranties.",
    },
  ];

  const milestones = [
    { year: "2015", event: "Company founded with a vision for sustainable lighting" },
    { year: "2017", event: "First major government contract for street lighting" },
    { year: "2019", event: "Expanded operations nationwide" },
    { year: "2021", event: "Launched residential solar lighting division" },
    { year: "2023", event: "Reached 10,000+ installations milestone" },
    { year: "2024", event: "Introduction of smart solar lighting systems" },
  ];

  return (
    <Box pt={8}>
      {/* Hero Section */}
      <Box sx={{ background: "linear-gradient(to bottom right, #eff6ff, #fff)", py: 10 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" maxWidth="800px" mx="auto">
            <Typography variant="h2" fontWeight="bold" sx={{ color: "#111827" }}>
              About <Box component="span" sx={{ color: "#2563eb" }}>SolarBright</Box>
            </Typography>
            <Typography variant="h6" sx={{ color: "#4b5563", mt: 3, lineHeight: 1.7 }}>
              For nearly a decade, we've been at the forefront of solar lighting innovation,
              transforming how communities, businesses, and homes illuminate their spaces
              with clean, sustainable energy.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Mission & Vision */}
      <Box py={10}>
        <Container maxWidth="lg">
          <Grid container spacing={8}>
            <Grid item xs={12} md={6}>
              <Card elevation={6} sx={{ border: "none" }}>
                <CardContent sx={{ p: 6, textAlign: "center" }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      background: "linear-gradient(to right, #2563eb, #1d4ed8)",
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    <Target size={40} color="white" />
                  </Box>
                  <Typography variant="h4" fontWeight="bold" color="text.primary">
                    Our Mission
                  </Typography>
                  <Typography variant="body1" sx={{ color: "#4b5563", mt: 2, lineHeight: 1.7 }}>
                    To provide innovative, reliable, and sustainable solar lighting solutions
                    that reduce energy costs, minimize environmental impact, and enhance the
                    quality of life for communities worldwide.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card elevation={6} sx={{ border: "none" }}>
                <CardContent sx={{ p: 6, textAlign: "center" }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      background: "linear-gradient(to right, #facc15, #eab308)",
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    <Eye size={40} color="white" />
                  </Box>
                  <Typography variant="h4" fontWeight="bold" color="text.primary">
                    Our Vision
                  </Typography>
                  <Typography variant="body1" sx={{ color: "#4b5563", mt: 2, lineHeight: 1.7 }}>
                    To be the global leader in solar lighting technology, creating a brighter,
                    more sustainable future where clean energy powers every street, pathway,
                    and outdoor space.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Values */}
      <Box py={10} sx={{ bgcolor: "#f9fafb" }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography variant="h3" fontWeight="bold" color="text.primary" gutterBottom>
              Our Core Values
            </Typography>
            <Typography variant="h6" sx={{ color: "#4b5563", maxWidth: 700, mx: "auto" }}>
              These principles guide every decision we make and every product we create.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  elevation={4}
                  sx={{
                    border: "none",
                    "&:hover": { boxShadow: 8 },
                    transition: "0.3s",
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        background: "linear-gradient(to right, #2563eb, #facc15)",
                        borderRadius: 4,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2,
                      }}
                    >
                      <value.icon size={32} color="white" />
                    </Box>
                    <Typography variant="h6" fontWeight="600" color="text.primary">
                      {value.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#4b5563", mt: 1, lineHeight: 1.6 }}>
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Timeline */}
      <Box py={10}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              Our Journey
            </Typography>
            <Typography variant="h6" sx={{ color: "#4b5563", maxWidth: 700, mx: "auto" }}>
              From a small startup to a leading solar lighting company, here are the key milestones in our growth story.
            </Typography>
          </Box>

          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                height: "100%",
                width: 4,
                background: "linear-gradient(to bottom, #2563eb, #facc15)",
              }}
            />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {milestones.map((milestone, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    justifyContent: index % 2 === 0 ? "flex-start" : "flex-end",
                  }}
                >
                  <Box sx={{ width: "42%", textAlign: index % 2 === 0 ? "right" : "left" }}>
                    <Card elevation={4}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                          <Calendar size={20} color="#2563eb" />
                          <Typography variant="h5" fontWeight="bold" sx={{ color: "#2563eb" }}>
                            {milestone.year}
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500 }}>
                          {milestone.event}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Box>
                  <Box
                    sx={{
                      position: "absolute",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 16,
                      height: 16,
                      bgcolor: "#facc15",
                      borderRadius: "50%",
                      border: "4px solid white",
                      boxShadow: 3,
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Stats */}
      <Box py={10} sx={{ background: "linear-gradient(to right, #2563eb, #1d4ed8)", color: "white" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            {[
              { value: "10,000+", label: "Installations" },
              { value: "500+", label: "Happy Clients" },
              { value: "50+", label: "Cities Served" },
              { value: "9", label: "Years Experience" },
            ].map((stat, i) => (
              <Grid item xs={12} md={3} key={i}>
                <Typography variant="h3" fontWeight="bold">
                  {stat.value}
                </Typography>
                <Typography sx={{ color: "#bfdbfe" }}>{stat.label}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
