import { Link } from "react-router-dom";
import { Sparkles, Twitter, Instagram, Youtube, Github } from "lucide-react";

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Github, href: "#", label: "GitHub" },
];

const footerLinks = {
  browse: [
    { name: "All Anime", path: "/anime" },
    { name: "Top Rated", path: "/top-rated" },
    { name: "New Releases", path: "/anime?sort=year" },
    { name: "Popular", path: "/anime?sort=popularity" },
  ],
  genres: [
    { name: "Action", path: "/anime?genre=Action" },
    { name: "Romance", path: "/anime?genre=Romance" },
    { name: "Comedy", path: "/anime?genre=Comedy" },
    { name: "Drama", path: "/anime?genre=Drama" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/about" },
    { name: "Privacy Policy", path: "/about" },
    { name: "Terms of Service", path: "/about" },
  ],
};

export function Footer() {
  return null;
}
