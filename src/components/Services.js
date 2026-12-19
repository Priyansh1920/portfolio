import React from "react";

const services = [
  {
    title: "App development",
    description:
      "Building cross-platform apps from the first screen to the API behind it.",
    icon: (
      <svg className="icon phone" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="18" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Flutter",
    description:
      "Developing video calling, sign-in and navigation flows in Flutter.",
    icon: (
      <svg className="icon flutter" viewBox="0 0 256 256" fill="none">
        <path d="M38 164 L128 74 L164 110 L74 200 Z" fill="currentColor" />
        <path d="M164 110 L218 164 L182 200 L128 146 Z" fill="currentColor" opacity="0.8" />
      </svg>
    ),
  },
  {
    title: "Backend development",
    description:
      "Designing scalable REST APIs, databases, CMS integrations, and cloud infrastructure on AWS/S3.",
    icon: (
      <svg className="icon server" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="6" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="3" y="15" width="18" height="6" rx="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="7" cy="6" r="1" fill="currentColor" />
        <circle cx="7" cy="18" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "React Native",
    description:
      "Improving list rendering, live streaming and tracking on iOS and Android.",
    icon: (
      <svg className="icon rn" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="3" fill="currentColor" />
        <ellipse cx="18" cy="18" rx="15" ry="6" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="18" cy="18" rx="15" ry="6" transform="rotate(60 18 18)" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="18" cy="18" rx="15" ry="6" transform="rotate(-60 18 18)" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <div className="services">
      {services.map(service => (
        <div key={service.title}>{service.icon}<h4>{service.title}</h4><p>{service.description}</p></div>
      ))}
    </div>
  );
}
