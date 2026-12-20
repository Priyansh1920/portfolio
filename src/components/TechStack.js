const TECH = ["Node.js", "NestJS", "PostgreSQL", "MongoDB", "SQL", "AWS", "Firebase",
  "React", "React Native", "Flutter", "Dart", "JavaScript", "C++", "Git"];

export default function TechStack() {
  return <ul className="tech">{TECH.map(name => <li key={name}>{name}</li>)}</ul>;
}
