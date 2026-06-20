import React from "react";
import "../Navigation/leftNavigation.css";

const LeftNavigation = () => {
  const sections = [
    "Experience",
    "Companies",
    "Projects",
    "Education",
    "Hobbies",
  ];

  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        {sections.map((section) => (
          <li key={section}>
            <a href={`#${section.toLowerCase()}`}>
              {section}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default LeftNavigation;