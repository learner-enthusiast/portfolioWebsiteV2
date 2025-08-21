import { useState } from "react";
import { Briefcase, Home, Mail, User, Stars } from "lucide-react";

// Custom Solar System Icon Component
const SolarSystemIcon = () => (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.8" />
    <ellipse cx="12" cy="12" rx="8" ry="3" strokeWidth="1" opacity="0.6" />
    <ellipse
      cx="12"
      cy="12"
      rx="8"
      ry="3"
      strokeWidth="1"
      opacity="0.6"
      transform="rotate(45 12 12)"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="8"
      ry="3"
      strokeWidth="1"
      opacity="0.6"
      transform="rotate(-45 12 12)"
    />
    <circle cx="18" cy="12" r="1" fill="currentColor" opacity="0.8" />
    <circle cx="6" cy="12" r="0.8" fill="currentColor" opacity="0.8" />
  </svg>
);

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const closeNav = () => {
    setIsNavOpen(false);
  };

  const headerItems = [
    { title: "Home", href: "#home", icon: Home, planet: "🌍" },
    { title: "About", href: "#about", icon: User, planet: "🪐" },
    { title: "Projects", href: "#projects", icon: Briefcase, planet: "🔴" },
    { title: "Contact", href: "#contact", icon: Mail, planet: "🌙" },
  ];

  return (
    <>
      {/* Animated Background Stars */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0">
          {/* Twinkling Stars */}
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse rounded-full bg-white"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 2 + 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 z-50 flex w-full items-center justify-center p-4">
        <div className="flex w-full max-w-3/4 items-center justify-between">
          <h1 className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-xl font-bold text-transparent drop-shadow-lg">
            ✨ Arnab Samanta
          </h1>

          {/* Solar System Menu Icon */}
          <button
            onClick={toggleNav}
            className="relative cursor-pointer rounded-full border border-cyan-400/30 p-3 text-cyan-400 transition-all duration-500 ease-out hover:scale-110 hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20 hover:shadow-lg hover:shadow-cyan-400/30 active:scale-95"
          >
            <SolarSystemIcon />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 opacity-0 blur-md transition-opacity duration-300 hover:opacity-100"></div>
          </button>
        </div>
      </header>

      {/* Cosmic Overlay */}
      {isNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
          onClick={closeNav}
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, rgba(0, 0, 0, 0.7) 70%)",
          }}
        ></div>
      )}

      {/* Cosmic Glassmorphic Sidebar Navigation */}
      <nav
        className={`fixed top-0 right-0 z-50 h-full w-80 transform border-l border-cyan-400/30 shadow-2xl backdrop-blur-xl transition-transform duration-500 ease-out ${
          isNavOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background:
            "linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(51, 65, 85, 0.6) 50%, rgba(15, 23, 42, 0.9) 100%)",
          boxShadow:
            "0 0 30px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
        }}
      >
        {/* Close button with cosmic styling */}
        <div className="flex items-center justify-between p-6">
          <h2 className="flex w-full items-center justify-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-lg font-semibold tracking-wide text-transparent">
            Navigation
          </h2>
          <button
            onClick={closeNav}
            className="cursor-pointer rounded-full border border-cyan-400/30 p-2 text-cyan-400 transition-all duration-300 hover:rotate-180 hover:bg-gradient-to-r hover:from-red-500/20 hover:to-orange-500/20 hover:text-red-400"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Cosmic Divider */}
        <div className="px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/50 via-purple-400/50 to-transparent shadow-sm shadow-cyan-400/30"></div>
        </div>

        {/* Navigation Items with Solar System Theme */}
        <div className="flex flex-col space-y-3 px-8 py-6">
          {headerItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={index}
                href={item.href}
                onClick={closeNav}
                className="group relative flex items-center gap-4 rounded-2xl border border-transparent px-6 py-4 font-medium text-slate-300 transition-all duration-500 ease-out hover:scale-105 hover:border-cyan-400/30 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-purple-500/20 hover:text-cyan-100 hover:shadow-lg hover:shadow-cyan-400/20"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(147, 51, 234, 0.05) 100%)",
                }}
              >
                {/* Planet Emoji */}
                <span className="text-2xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
                  {item.planet}
                </span>

                {/* Icon */}
                <Icon className="h-5 w-5 text-slate-400 transition-all duration-300 group-hover:text-cyan-400 group-hover:drop-shadow-md" />

                {/* Title */}
                <span className="relative z-10 bg-gradient-to-r from-slate-300 to-slate-100 bg-clip-text text-lg font-medium transition-all duration-300 group-hover:from-cyan-300 group-hover:to-purple-300">
                  {item.title}
                </span>

                {/* Animated cosmic underline */}
                <div className="absolute bottom-2 left-6 h-0.5 w-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 shadow-sm shadow-cyan-400/50 transition-all duration-500 group-hover:w-32"></div>

                {/* Orbital glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/0 via-blue-400/0 to-purple-400/0 blur-sm transition-all duration-500 group-hover:from-cyan-400/20 group-hover:via-blue-400/15 group-hover:to-purple-400/20"></div>

                {/* Floating particles effect */}
                <div className="absolute top-4 right-4 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <Stars
                    className="h-4 w-4 animate-spin text-cyan-400"
                    style={{ animationDuration: "3s" }}
                  />
                </div>
              </a>
            );
          })}
        </div>

        {/* Cosmic footer with galaxy gradient */}
        <div className="absolute right-8 bottom-8 left-8">
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/40 via-purple-400/40 to-transparent shadow-sm shadow-purple-400/30"></div>
          <div className="mt-4 text-center">
            <span className="text-sm text-slate-400 opacity-75">
              🌟 Explore the cosmos 🌟
            </span>
          </div>
        </div>

        {/* Floating cosmic elements */}
        <div className="absolute top-20 left-4 animate-pulse opacity-30">
          <span className="text-2xl">⭐</span>
        </div>
        <div
          className="absolute top-40 right-6 animate-bounce opacity-40"
          style={{ animationDuration: "3s" }}
        >
          <span className="text-xl">🌟</span>
        </div>
        <div
          className="absolute bottom-32 left-8 animate-pulse opacity-35"
          style={{ animationDelay: "1s" }}
        >
          <span className="text-lg">✨</span>
        </div>
      </nav>
    </>
  );
};

export default Header;
