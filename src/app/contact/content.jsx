"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Typography
} from "@mui/material";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Calendar } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We'll contact you within 24 hours.");
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const contactInfo = [
    { icon: Phone, title: "Phone", details: ["+1 (555) 123-4567", "+1 (555) 123-4568"], color: "text-blue-600" },
    { icon: Mail, title: "Email", details: ["info@solarbright.com", "sales@solarbright.com"], color: "text-green-600" },
    { icon: MapPin, title: "Address", details: ["123 Solar Street", "Green City, GC 12345"], color: "text-purple-600" },
    { icon: Clock, title: "Business Hours", details: ["Mon-Fri: 8AM - 6PM", "Sat: 9AM - 4PM"], color: "text-orange-600" }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20 text-center">
        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Get in <span className="text-blue-600">Touch</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Ready to transform your space with solar lighting? Contact our experts 
          for a free consultation and custom quote tailored to your needs.
        </p>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-all">
              <CardContent className="text-center space-y-4 p-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto bg-gradient-to-r from-blue-100 to-blue-50">
                  <info.icon className={`w-8 h-8 ${info.color}`} />
                </div>
                <Typography variant="h6">{info.title}</Typography>
                {info.details.map((detail, idx) => (
                  <Typography key={idx} className="text-gray-600">{detail}</Typography>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <Typography variant="h4" className="font-bold mb-4">
              Send Us a Message
            </Typography>
            <Typography className="text-gray-600 mb-8">
              Fill out the form below and our solar lighting experts will get back 
              to you within 24 hours with a personalized solution.
            </Typography>

            <Card className="shadow-xl">
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <TextField
                      label="Full Name *"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                      fullWidth
                    />
                    <TextField
                      label="Email *"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      fullWidth
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <TextField
                      label="Phone Number"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      fullWidth
                    />
                    <TextField
                      label="Company/Organization"
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      fullWidth
                    />
                  </div>
                  <TextField
                    select
                    label="Project Type"
                    value={formData.projectType}
                    onChange={(e) => handleChange("projectType", e.target.value)}
                    fullWidth
                  >
                    <MenuItem value="">Select project type</MenuItem>
                    <MenuItem value="residential">Residential Lighting</MenuItem>
                    <MenuItem value="commercial">Commercial Installation</MenuItem>
                    <MenuItem value="government">Government Project</MenuItem>
                    <MenuItem value="industrial">Industrial Lighting</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </TextField>
                  <TextField
                    label="Project Details *"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    multiline
                    rows={4}
                    required
                    fullWidth
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    startIcon={<Send />}
                    className="!py-3 text-lg"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Map & Additional Info */}
          <div className="space-y-8">
            <div>
              <Typography variant="h4" className="font-bold mb-4">
                Visit Our Showroom
              </Typography>
              <Typography className="text-gray-600 mb-6">
                See our solar lighting products in action at our state-of-the-art 
                showroom and testing facility.
              </Typography>
            </div>

            {/* Map Placeholder */}
            <Card className="shadow-xl">
              <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 flex flex-col items-center justify-center">
                <MapPin className="w-12 h-12 text-blue-600" />
                <Typography className="text-blue-800 font-semibold">Interactive Map</Typography>
                <Typography className="text-blue-600 text-sm">123 Solar Street, Green City</Typography>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg">
              <CardContent className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <Typography className="font-semibold">Live Chat</Typography>
                  <Typography variant="body2" className="text-gray-600">Chat with our experts now</Typography>
                </div>
                <Button variant="outlined" size="small" className="ml-auto">Start Chat</Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <Typography className="font-semibold">Schedule Visit</Typography>
                  <Typography variant="body2" className="text-gray-600">Book a showroom tour</Typography>
                </div>
                <Button variant="outlined" size="small" className="ml-auto">Book Now</Button>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="shadow-lg bg-gradient-to-r from-red-50 to-orange-50">
              <CardContent>
                <Typography className="font-semibold mb-2">Emergency Support</Typography>
                <Typography variant="body2" className="text-gray-600 mb-4">
                  For urgent technical support or maintenance issues
                </Typography>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-red-600" />
                  <span className="font-semibold text-red-600">+1 (555) 911-SOLAR</span>
                </div>
                <Typography variant="caption" className="text-gray-500">Available 24/7</Typography>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
