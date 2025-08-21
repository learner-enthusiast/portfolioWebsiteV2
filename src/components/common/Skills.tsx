import React from "react";
import SkillCircle from "../ui/SkillCircle";

const skillsData = [
  {
    title: "Frontend Development",
    description:
      "React, Svelte, Tailwind, MaterialUI, TypeScript, responsive design.",
    percentage: 90,
  },
  {
    title: "Backend Development",
    description: "Node.js, Django, FastAPI, REST & GraphQL APIs.",
    percentage: 85,
  },
  {
    title: "Databases",
    description: "MongoDB, PostgreSQL, MySQL – schema design & optimization.",
    percentage: 80,
  },
  {
    title: "State Management",
    description: "Redux, Context API, handling async data updates.",
    percentage: 88,
  },
  {
    title: "Real-Time Systems",
    description: "WebSockets for live updates & real-time communication.",
    percentage: 75,
  },
  {
    title: "Data Visualization",
    description: "Interactive charts with D3.js, Recharts, and Chart.js.",
    percentage: 82,
  },
  {
    title: "DevOps & Tools",
    description: "Git, GitHub, CI/CD basics, Linux & cloud deployments.",
    percentage: 70,
  },
  {
    title: "Programming Languages",
    description: "Proficient in JavaScript & Python.",
    percentage: 92,
  },
  {
    title: "Open Source",
    description: "Top contributor to Hitesh Choudhary’s API Hub project.",
    percentage: 95,
  },
];

const Skills = () => {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">My Skills</h2>
        <p className="mx-auto mt-2 max-w-2xl text-lg text-gray-400">
          A mix of technical expertise and problem-solving to build scalable,
          modern applications.
        </p>

        {/* Skill Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillsData.map((skill, index) => (
            <SkillCircle key={index} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
