import React from "react";

type SkillCircleProps = {
  title: string;
  description: string;
};

const SkillCircle: React.FC<SkillCircleProps> = ({ title, description }) => {
  const radius = 95;
  const stroke = 16;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  return (
    <div className="group relative flex flex-col items-center">
      {/* Cosmic background nebula */}
      <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-orange-500/20 via-yellow-500/10 to-red-500/15 opacity-0 blur-3xl transition-all duration-1000 group-hover:scale-125 group-hover:opacity-80" />

      {/* Solar corona effect */}
      <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-yellow-400/10 via-orange-400/5 to-transparent opacity-0 blur-2xl transition-all duration-800 group-hover:scale-110 group-hover:opacity-60" />

      {/* Main solar system container */}
      <div className="relative overflow-hidden rounded-[3rem] border border-orange-400/20 bg-gradient-to-br from-gray-900/80 via-gray-800/60 to-black/80 p-10 text-center shadow-[0_0_60px_rgba(255,165,0,0.2)] backdrop-blur-[25px] transition-all duration-700 hover:scale-105 hover:border-yellow-400/40 hover:shadow-[0_0_100px_rgba(255,165,0,0.4)]">
        {/* Starfield background */}
        <div className="absolute inset-0 opacity-60">
          <div
            className="absolute top-4 left-8 h-1 w-1 animate-pulse rounded-full bg-white/80"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="absolute top-12 right-6 h-0.5 w-0.5 animate-pulse rounded-full bg-blue-200/70"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-16 left-4 h-1 w-1 animate-pulse rounded-full bg-white/60"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute right-12 bottom-8 h-0.5 w-0.5 animate-pulse rounded-full bg-yellow-200/80"
            style={{ animationDelay: "0.5s" }}
          />
          <div
            className="absolute top-20 left-16 h-0.5 w-0.5 animate-pulse rounded-full bg-white/90"
            style={{ animationDelay: "1.5s" }}
          />
          <div
            className="absolute top-6 right-20 h-1 w-1 animate-pulse rounded-full bg-blue-100/60"
            style={{ animationDelay: "2.5s" }}
          />
        </div>

        {/* Solar system orbital rings */}
        <div className="relative z-10 mb-8">
          <svg
            height={radius * 2.4}
            width={radius * 2.4}
            className="transition-all duration-500 group-hover:scale-105"
            style={{
              filter: "drop-shadow(0 0 30px rgba(255,165,0,0.3))",
            }}
          >
            {/* Outer asteroid belt */}
            <circle
              stroke="rgba(139,69,19,0.4)"
              fill="transparent"
              strokeWidth={1.5}
              r={normalizedRadius + 25}
              cx={radius * 1.2}
              cy={radius * 1.2}
              strokeDasharray="3 6"
              className="opacity-50 transition-all duration-1000 group-hover:opacity-80"
              style={{
                animation: "orbit 60s linear infinite",
              }}
            />

            {/* Jupiter orbit */}
            <circle
              stroke="rgba(255,140,0,0.3)"
              fill="transparent"
              strokeWidth={1}
              r={normalizedRadius + 18}
              cx={radius * 1.2}
              cy={radius * 1.2}
              strokeDasharray="4 8"
              className="opacity-40 transition-all duration-1000 group-hover:opacity-70"
              style={{
                animation: "orbit 45s linear infinite reverse",
              }}
            />

            {/* Mars orbit */}
            <circle
              stroke="rgba(220,20,60,0.4)"
              fill="transparent"
              strokeWidth={1}
              r={normalizedRadius + 12}
              cx={radius * 1.2}
              cy={radius * 1.2}
              strokeDasharray="2 4"
              className="opacity-45 transition-all duration-1000 group-hover:opacity-75"
              style={{
                animation: "orbit 30s linear infinite",
              }}
            />

            {/* Earth orbit */}
            <circle
              stroke="rgba(100,149,237,0.5)"
              fill="transparent"
              strokeWidth={1.5}
              r={normalizedRadius + 6}
              cx={radius * 1.2}
              cy={radius * 1.2}
              strokeDasharray="1 2"
              className="opacity-50 transition-all duration-1000 group-hover:opacity-80"
              style={{
                animation: "orbit 20s linear infinite reverse",
              }}
            />

            {/* Solar core glow */}
            <circle
              fill="url(#solarCore)"
              r={normalizedRadius - stroke - 8}
              cx={radius * 1.2}
              cy={radius * 1.2}
              className="opacity-40 transition-opacity duration-500 group-hover:opacity-70"
            />

            {/* Main solar ring - fully illuminated */}
            <circle
              stroke="url(#solarGradient)"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx={radius * 1.2}
              cy={radius * 1.2}
              strokeLinecap="round"
              className="transition-all duration-[2000ms] ease-out"
              style={{
                filter:
                  "drop-shadow(0 0 15px rgba(255,165,0,0.9)) drop-shadow(0 0 30px rgba(255,69,0,0.5))",
              }}
            />

            {/* Orbiting planets */}
            <g className="opacity-70 transition-opacity duration-500 group-hover:opacity-100">
              {/* Mercury */}
              <circle
                fill="#8C7853"
                r={2}
                cx={radius * 1.2 + (normalizedRadius + 6) * Math.cos(0)}
                cy={radius * 1.2 + (normalizedRadius + 6) * Math.sin(0)}
                className="transition-all duration-500"
                style={{
                  animation: "planet 20s linear infinite reverse",
                }}
              />

              {/* Earth */}
              <circle
                fill="url(#earthGradient)"
                r={3}
                cx={radius * 1.2 + (normalizedRadius + 12) * Math.cos(Math.PI)}
                cy={radius * 1.2 + (normalizedRadius + 12) * Math.sin(Math.PI)}
                style={{
                  animation: "planet 30s linear infinite",
                  filter: "drop-shadow(0 0 4px rgba(100,149,237,0.6))",
                }}
              />

              {/* Mars */}
              <circle
                fill="#CD5C5C"
                r={2.5}
                cx={
                  radius * 1.2 + (normalizedRadius + 18) * Math.cos(Math.PI / 2)
                }
                cy={
                  radius * 1.2 + (normalizedRadius + 18) * Math.sin(Math.PI / 2)
                }
                style={{
                  animation: "planet 45s linear infinite reverse",
                  filter: "drop-shadow(0 0 3px rgba(220,20,60,0.5))",
                }}
              />
            </g>

            {/* Enhanced Gradient Definitions */}
            <defs>
              <radialGradient id="solarCore" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
                <stop offset="30%" stopColor="rgba(255,215,0,0.5)" />
                <stop offset="60%" stopColor="rgba(255,140,0,0.3)" />
                <stop offset="100%" stopColor="rgba(255,69,0,0.2)" />
              </radialGradient>

              <linearGradient
                id="solarGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFF700" />
                <stop offset="20%" stopColor="#FFD700" />
                <stop offset="40%" stopColor="#FF8C00" />
                <stop offset="60%" stopColor="#FF6347" />
                <stop offset="80%" stopColor="#FF4500" />
                <stop offset="100%" stopColor="#DC143C" />
              </linearGradient>

              <radialGradient id="earthGradient" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#87CEEB" />
                <stop offset="70%" stopColor="#4169E1" />
                <stop offset="100%" stopColor="#191970" />
              </radialGradient>

              <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="40%" stopColor="rgba(255,215,0,0.7)" />
                <stop offset="80%" stopColor="rgba(255,140,0,0.4)" />
                <stop offset="100%" stopColor="rgba(255,69,0,0.2)" />
              </radialGradient>
            </defs>

            {/* Central sun core - brighter since no text */}
            <circle
              fill="url(#sunGradient)"
              r={normalizedRadius - stroke - 2}
              cx={radius * 1.2}
              cy={radius * 1.2}
              className="opacity-30 transition-opacity duration-500 group-hover:opacity-60"
              style={{
                filter: "blur(1px)",
              }}
            />

            {/* Central bright core */}
            <circle
              fill="rgba(255,255,255,0.8)"
              r={15}
              cx={radius * 1.2}
              cy={radius * 1.2}
              className="opacity-60 transition-opacity duration-500 group-hover:opacity-90"
              style={{
                filter: "drop-shadow(0 0 20px rgba(255,215,0,0.8))",
              }}
            />
          </svg>
        </div>

        {/* Cosmic content */}
        <div className="relative z-10 space-y-4">
          <h3 className="bg-gradient-to-r from-yellow-200 via-orange-200 to-red-200 bg-clip-text text-2xl font-bold text-transparent transition-all duration-500 group-hover:from-white group-hover:via-yellow-100 group-hover:to-orange-100">
            {title}
          </h3>
          <div className="mx-auto h-px w-16 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent transition-all duration-500 group-hover:w-24 group-hover:via-yellow-400/80" />
          <p className="max-w-[220px] text-sm leading-relaxed text-gray-300/90 transition-all duration-300 group-hover:text-orange-100/90">
            {description}
          </p>
        </div>

        {/* Solar flares and cosmic particles */}
        <div
          className="absolute top-2 right-4 h-3 w-3 rounded-full bg-yellow-400/60 opacity-0 transition-all duration-500 group-hover:animate-pulse group-hover:opacity-100"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute bottom-4 left-2 h-2 w-2 rounded-full bg-orange-400/70 opacity-0 transition-all duration-700 group-hover:opacity-100"
          style={{ animationDelay: "0.3s" }}
        />
        <div
          className="absolute top-1/3 right-2 h-1.5 w-1.5 rounded-full bg-red-400/50 opacity-0 transition-all duration-600 group-hover:animate-bounce group-hover:opacity-100"
          style={{ animationDelay: "0.6s" }}
        />
        <div
          className="absolute bottom-1/3 left-4 h-1 w-1 rounded-full bg-yellow-300/80 opacity-0 transition-all duration-800 group-hover:animate-ping group-hover:opacity-100"
          style={{ animationDelay: "0.9s" }}
        />
        <div
          className="absolute top-16 right-8 h-1 w-1 rounded-full bg-orange-300/60 opacity-0 transition-all duration-900 group-hover:opacity-100"
          style={{ animationDelay: "1.2s" }}
        />
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes orbit {
            from { 
              stroke-dashoffset: 0;
              transform: rotate(0deg);
            }
            to { 
              stroke-dashoffset: -50px;
              transform: rotate(360deg);
            }
          }
          
          @keyframes planet {
            from { transform: rotate(0deg) translateX(20px) rotate(0deg); }
            to { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
          }
        `,
        }}
      />
    </div>
  );
};

export default SkillCircle;
