import React, { useMemo } from "react";
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  Heart,
  ExternalLink,
  Globe,
} from "lucide-react";

const SolarSystemFooter: React.FC = () => {
  // Memoize starfield for performance
  const starField = useMemo(
    () =>
      [...Array(40)].map((_, i) => (
        <div
          key={i}
          className="absolute h-px w-px rounded-full bg-white/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `twinkle ${2 + Math.random() * 3}s infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      )),
    []
  );

  // Social links configuration - replace with your actual links
  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/yourusername",
      color: "hover:text-gray-300 hover:shadow-gray-500/20",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/yourusername",
      color: "hover:text-blue-400 hover:shadow-blue-500/20",
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://twitter.com/yourusername",
      color: "hover:text-sky-400 hover:shadow-sky-500/20",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/yourusername",
      color: "hover:text-pink-400 hover:shadow-pink-500/20",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:your.email@example.com",
      color: "hover:text-purple-400 hover:shadow-purple-500/20",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#000204] py-16 sm:py-20">
      {/* Cosmic background effects */}
      <div className="absolute inset-0">
        {/* Nebula effects */}
        <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-purple-500/5 blur-3xl" />
        <div className="absolute top-0 right-1/3 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="absolute right-0 bottom-1/3 h-48 w-48 rounded-full bg-pink-500/5 blur-3xl" />

        {/* Optimized starfield */}
        {starField}

        {/* Floating cosmic particles */}
        <div className="absolute top-1/4 left-1/4 h-2 w-2 animate-pulse rounded-full bg-yellow-400/40" />
        <div
          className="absolute top-3/4 right-1/4 h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400/50"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-3/4 h-1 w-1 animate-pulse rounded-full bg-purple-400/60"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="text-center">
          {/* Solar system orbital rings */}
          <div className="relative mx-auto mb-8 h-32 w-32 sm:mb-12 sm:h-40 sm:w-40">
            {/* Outer orbit */}
            <div className="animate-spin-slow absolute inset-0 rounded-full border border-purple-500/20">
              <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 shadow-lg shadow-purple-400/50" />
            </div>

            {/* Middle orbit */}
            <div
              className="animate-spin-slow absolute inset-4 rounded-full border border-blue-500/20"
              style={{
                animationDuration: "20s",
                animationDirection: "reverse",
              }}
            >
              <div className="absolute -top-1 right-0 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 shadow-lg shadow-blue-400/50" />
            </div>

            {/* Inner orbit */}
            <div
              className="animate-spin-slow absolute inset-8 rounded-full border border-yellow-500/30"
              style={{ animationDuration: "15s" }}
            >
              <div className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg shadow-yellow-400/50" />
            </div>

            {/* Central star/sun */}
            <div className="absolute inset-12 animate-pulse rounded-full bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 shadow-2xl shadow-orange-500/30" />
          </div>

          {/* Brand/Name */}
          <h3 className="mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent sm:mb-8 sm:text-3xl">
            Your Name
          </h3>

          {/* Social Links */}
          <div className="mb-8 flex flex-wrap justify-center gap-4 sm:mb-12 sm:gap-6">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-800/40 via-gray-900/60 to-black/80 text-gray-400 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-purple-400/50 sm:h-14 sm:w-14 ${social.color}`}
                  aria-label={`Visit ${social.name}`}
                >
                  {/* Glow effect */}
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-pink-500/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

                  <IconComponent className="relative z-10 h-5 w-5 transition-transform duration-200 group-hover:scale-110 sm:h-6 sm:w-6" />

                  {/* Orbital ring on hover */}
                  <div className="group-hover:animate-spin-slow absolute inset-0 rounded-full border border-transparent transition-all duration-300 group-hover:border-current" />
                </a>
              );
            })}
          </div>

          {/* Quick Links */}
          <div className="mb-8 flex flex-wrap justify-center gap-6 text-sm text-gray-400 sm:gap-8">
            <a
              href="#about"
              className="flex items-center gap-1 transition-colors duration-200 hover:text-purple-400"
            >
              <Globe className="h-4 w-4" />
              About
            </a>
            <a
              href="#projects"
              className="flex items-center gap-1 transition-colors duration-200 hover:text-blue-400"
            >
              <ExternalLink className="h-4 w-4" />
              Projects
            </a>
            <a
              href="#contact"
              className="flex items-center gap-1 transition-colors duration-200 hover:text-pink-400"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
          </div>

          {/* Divider */}
          <div className="mx-auto mb-6 h-px w-full max-w-md bg-gradient-to-r from-transparent via-gray-600/50 to-transparent" />

          {/* Copyright */}
          <div className="text-center">
            <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500">
              <span>© 2025 Your Name. Made with</span>
              <Heart className="h-4 w-4 animate-pulse text-red-400" />
              <span>and lots of ☕</span>
            </p>
            <p className="mt-2 text-xs text-gray-600">
              Powered by React & Tailwind CSS • Designed in the cosmos ✨
            </p>
          </div>
        </div>

        {/* Floating cosmic elements */}
        <div className="pointer-events-none absolute inset-0">
          {/* Meteor streak */}
          <div className="absolute top-1/4 left-0 h-px w-16 rotate-45 transform animate-pulse bg-gradient-to-r from-transparent via-white/60 to-transparent" />

          {/* Comet tail */}
          <div
            className="absolute right-4 bottom-1/3 h-px w-12 -rotate-12 transform bg-gradient-to-l from-blue-400/40 to-transparent"
            style={{ animation: "fade 3s ease-in-out infinite" }}
          />
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes twinkle {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }
          
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes fade {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 0.8; }
          }
          
          .animate-spin-slow {
            animation: spin-slow 30s linear infinite;
          }
        `,
        }}
      />
    </footer>
  );
};

export default SolarSystemFooter;
