import React from "react";
import { usePortfolio } from "../context/PortfolioContext";

// Heroicons (outline) path data, keyed by the `icon` field on each skill group.
const ICON_PATHS = {
  sparkles: [
    "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
  ],
  search: ["M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"],
  shield: [
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  ],
  cpu: [
    "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
  ],
  chart: [
    "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  ],
  database: [
    "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4",
  ],
  code: ["M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"],
  cloud: [
    "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
  ],
  terminal: [
    "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  ],
};

const SkillIcon = ({ name }) => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true">
    {(ICON_PATHS[name] || ICON_PATHS.code).map((d) => (
      <path
        key={d}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d={d}
      />
    ))}
  </svg>
);

const Skills = () => {
  const { skills } = usePortfolio();

  return (
    <section id="skills" className="section-container bg-gray-50">
      <h2 className="section-title text-gray-900">
        Technical <span className="text-primary">Skills</span>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {skills.map((category, index) => (
          <div
            key={category.title}
            className="card h-full flex flex-col hover:shadow-xl transition-shadow duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary">
                <SkillIcon name={category.icon} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 leading-tight">
                  {category.title}
                </h3>
                <p className="text-xs font-medium text-gray-500 mt-0.5">
                  {category.skills.length} skills
                </p>
              </div>
            </div>
            <div className="flex flex-wrap content-start gap-2">
              {category.skills.map((skill) => (
                <span key={skill} className="skill-badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
