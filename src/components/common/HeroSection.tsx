import React from "react";
import globe from "../../assets/videos/Globe.mp4";
const HeroSection = () => {
  return (
    <div className="relative h-screen w-full pt-[100px]">
      <video
        src={globe}
        autoPlay
        loop
        muted
        playsInline
        className="h-auto min-h-full object-cover sm:w-full"
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-2">
          <h1
            className="text-center text-[28px] leading-[100%] font-normal tracking-[0%] sm:text-[52px]"
            style={{
              background:
                "linear-gradient(180deg, #FFFFFF 28.23%, #2A2A33 125.81%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Arnab Samanta
          </h1>
          <h2
            className="text-[28px] font-medium sm:text-[52px]"
            style={{
              background: "linear-gradient(90deg, #1193F0 0%, #8A7AFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Full Stack Developer
          </h2>
          <h3 className="max-w-[636px] text-center text-[14px] text-white sm:text-[18px]">
            Creating scalable, secure apps with a focus on performance and great
            user experience. Driven by curiosity and problem-solving.
          </h3>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
