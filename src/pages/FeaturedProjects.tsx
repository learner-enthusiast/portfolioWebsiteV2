import React, { useState, useCallback, useMemo } from "react";
import { ExternalLink, Github, Star, Rocket, Eye } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl: string;
}

const FeaturedProjects: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  // Memoize projects array to prevent re-creation on every render
  const projects: Project[] = useMemo(
    () => [
      {
        id: 1,
        title: "E-Commerce Platform",
        description:
          "Modern e-commerce platform with advanced filtering, cart functionality, and secure payment integration.",
        longDescription:
          "A full-featured online store built with React and Node.js. Includes user authentication, product management, shopping cart, order tracking, and Stripe payment integration.",
        technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
        liveUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/ecommerce-platform",
        imageUrl:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      },
      {
        id: 2,
        title: "Analytics Dashboard",
        description:
          "Interactive dashboard with real-time data visualization, charts, and comprehensive reporting features.",
        longDescription:
          "A comprehensive admin dashboard featuring real-time analytics, interactive charts using Chart.js, user management, and detailed reporting with export capabilities.",
        technologies: [
          "React",
          "Chart.js",
          "TypeScript",
          "Tailwind CSS",
          "Firebase",
        ],
        liveUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/analytics-dashboard",
        imageUrl:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      },
      {
        id: 3,
        title: "Task Management App",
        description:
          "Collaborative project management tool with team features, deadlines, and progress tracking.",
        longDescription:
          "A full-stack project management application with drag-and-drop functionality, team collaboration, file uploads, and real-time notifications using Socket.io.",
        technologies: [
          "Vue.js",
          "Node.js",
          "PostgreSQL",
          "Socket.io",
          "AWS S3",
        ],
        liveUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/task-manager",
        imageUrl:
          "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      },
      {
        id: 4,
        title: "Restaurant Website",
        description:
          "Beautiful restaurant website with online reservations, menu showcase, and contact integration.",
        longDescription:
          "A responsive restaurant website featuring online table reservations, interactive menu with filtering, photo gallery, and integrated contact forms with email notifications.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP"],
        liveUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/restaurant-website",
        imageUrl:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
      },
      {
        id: 5,
        title: "Personal Portfolio",
        description:
          "Creative portfolio website showcasing projects with smooth animations and interactive elements.",
        longDescription:
          "A modern portfolio website built with React featuring smooth scrolling, interactive animations, project showcase, blog integration, and contact form with email service.",
        technologies: [
          "React",
          "GSAP",
          "Tailwind CSS",
          "Framer Motion",
          "Netlify",
        ],
        liveUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/portfolio-website",
        imageUrl:
          "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
      },
      {
        id: 6,
        title: "Social Media Dashboard",
        description:
          "Social media management tool with post scheduling, analytics, and multi-platform integration.",
        longDescription:
          "A comprehensive social media management platform allowing users to schedule posts, track engagement metrics, and manage multiple social media accounts from one dashboard.",
        technologies: ["React", "Redux", "Node.js", "MongoDB", "Twitter API"],
        liveUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/social-dashboard",
        imageUrl:
          "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&h=400&fit=crop",
      },
    ],
    []
  );

  // Memoize hover handlers to prevent recreation
  const handleMouseEnter = useCallback((projectId: number) => {
    setHoveredProject(projectId);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredProject(null);
  }, []);

  // Memoize starfield to prevent regeneration
  const starField = useMemo(
    () =>
      [...Array(50)].map((_, i) => (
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

  return (
    <section className="relative min-h-screen bg-[#000204] py-20">
      {/* Simplified background effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Nebula effects - simplified */}
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="absolute top-1/2 left-0 h-64 w-64 rounded-full bg-pink-500/5 blur-3xl" />

        {/* Optimized starfield */}
        {starField}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 sm:mb-6 sm:gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/20 sm:h-12 sm:w-12">
              <Rocket className="h-5 w-5 text-white sm:h-6 sm:w-6" />
            </div>
            <h2 className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-3xl font-black text-transparent sm:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 shadow-lg shadow-pink-500/20 sm:h-12 sm:w-12">
              <Star className="h-5 w-5 text-white sm:h-6 sm:w-6" />
            </div>
          </div>
          <p className="mx-auto max-w-3xl px-4 text-base leading-relaxed text-gray-300 sm:text-lg lg:text-xl">
            A showcase of my web development projects, featuring modern
            technologies and creative solutions. Each project represents hours
            of dedication to crafting exceptional user experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {projects.map((project, index) => {
            const isHovered = hoveredProject === project.id;

            return (
              <div
                key={project.id}
                className="group animate-fade-in relative transform-gpu opacity-0 transition-all duration-300 ease-out sm:hover:scale-105"
                style={{
                  animationDelay: `${index * 150}ms`,
                  willChange: "transform",
                }}
                onMouseEnter={() => handleMouseEnter(project.id)}
                onMouseLeave={handleMouseLeave}
              >
                {/* Glow effect - simplified */}
                <div
                  className={`absolute -inset-2 rounded-3xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 opacity-0 blur-xl transition-opacity duration-700 ${isHovered ? "sm:opacity-100" : ""}`}
                />

                <div className="relative overflow-hidden rounded-3xl border border-gray-700/50 bg-gradient-to-br from-gray-800/90 via-gray-900/90 to-black/90 backdrop-blur-xl transition-all duration-500 hover:border-purple-400/50">
                  {/* Project image */}
                  <div className="relative h-40 overflow-hidden sm:h-48">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className={`h-full w-full object-cover transition-transform duration-700 ${isHovered ? "sm:scale-110" : "scale-100"}`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Action buttons - different icons */}
                    <div
                      className={`absolute top-3 right-3 flex gap-2 transition-all duration-300 sm:top-4 sm:right-4 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0 sm:opacity-0"} sm:group-hover:translate-y-0 sm:group-hover:opacity-100`}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/90 backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-blue-500 sm:h-10 sm:w-10"
                          aria-label="View live demo"
                        >
                          <Eye className="h-3 w-3 text-white sm:h-4 sm:w-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800/90 backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-gray-700 sm:h-10 sm:w-10"
                          aria-label="View source code"
                        >
                          <Github className="h-3 w-3 text-white sm:h-4 sm:w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6">
                    <h3
                      className={`mb-2 text-lg font-bold transition-all duration-300 sm:mb-3 sm:text-xl ${isHovered ? "sm:bg-gradient-to-r sm:from-purple-400 sm:to-blue-400 sm:bg-clip-text sm:text-transparent" : "text-white"}`}
                    >
                      {project.title}
                    </h3>
                    <p className="mb-3 min-h-[2.5rem] text-sm leading-relaxed text-gray-300 sm:mb-4 sm:min-h-[3rem]">
                      {isHovered
                        ? project.longDescription
                        : project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <span
                          key={tech}
                          className="rounded-md border border-gray-600/50 bg-gradient-to-r from-gray-700 to-gray-600 px-2 py-0.5 text-xs text-gray-200 sm:rounded-lg sm:py-1"
                          style={{ animationDelay: `${i * 100}ms` }}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="rounded-md border border-purple-500/30 bg-gradient-to-r from-purple-600/20 to-blue-600/20 px-2 py-0.5 text-xs text-purple-300 sm:rounded-lg sm:py-1">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Solar flares and cosmic particles */}
                  <div
                    className="absolute top-2 right-2 h-2 w-2 rounded-full bg-yellow-400/60 opacity-0 transition-all duration-500 group-hover:animate-pulse group-hover:opacity-100"
                    style={{ animationDelay: "0s" }}
                  />
                  <div
                    className="absolute bottom-4 left-2 h-1.5 w-1.5 rounded-full bg-orange-400/70 opacity-0 transition-all duration-700 group-hover:opacity-100"
                    style={{ animationDelay: "0.3s" }}
                  />
                  <div
                    className="absolute top-1/3 right-2 h-1 w-1 rounded-full bg-red-400/50 opacity-0 transition-all duration-600 group-hover:animate-bounce group-hover:opacity-100"
                    style={{ animationDelay: "0.6s" }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 px-4 text-center sm:mt-16">
          <p className="mb-4 text-sm text-gray-400 sm:mb-6 sm:text-base">
            Want to explore more projects or discuss a collaboration?
          </p>
          <button className="group relative rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 sm:px-8 sm:py-4 sm:text-base">
            <span className="relative z-10 flex items-center gap-2">
              <Github className="h-4 w-4 sm:h-5 sm:w-5" />
              View All on GitHub
            </span>
          </button>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes twinkle {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }
          
          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .animate-fade-in {
            animation: fade-in 0.8s ease-out forwards;
          }
        `,
        }}
      />
    </section>
  );
};

export default FeaturedProjects;
