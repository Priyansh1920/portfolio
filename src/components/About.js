import profile from "../assets/Priyansh.png";
import TechStack from "./TechStack";
import Services from "./Services";

const experience = [
  ["Sep 2026 – now", "Digantara", "Backend Engineer, SDE-1", "I build and maintain backend services and REST APIs.", "https://www.digantara.co.in/"],
  ["Jun 2025 – Aug 2026", "CrossBo AI", "Full Stack Engineer, SDE-1", "I shipped features for Genie and Luna across 10+ hotel chains and cut asset load times by about 30% with CDN caching.", "https://www.crossbo.com/"],
  ["Jun 2024 – Dec 2024", "Novus Hi-Tech", "Full Stack Engineering Intern", "I built live video streaming and real-time tracking features with React Native, Node.js and MongoDB.", "https://novushitech.com/"],
  ["May 2023 – Jul 2023", "GirlScript Summer of Code", "Coordinator", "I contributed to open-source mobile apps and coordinated work with other developers."]
];

export default function About() {
  return (
    <section id="about" className="container block">
      <div className="about">
        <div className="profile">
          <h2>About me</h2>
          <img src={profile} alt="Priyansh Kashyap" loading="lazy" />
          <p className="lead">I’m Priyansh, a backend engineer with a background in mobile development. I’ve worked on both sides of an API, from the database query to the screen that renders the result.</p>
          <p>Outside work, I’ve built <a href="https://github.com/Priyansh1920">15+ projects</a> and solved <a href="https://leetcode.com/u/Honey_19/">800+ problems on LeetCode</a>.</p>
        </div>
        <div>
          <h3>Experience</h3>
          {experience.map(([dates, company, role, summary, link]) => (
            <div className="job" key={company}>
              <span>{dates}</span>
              <div>
                <h4>{link ? <a href={link}>{company}</a> : company} <span>· {role}</span></h4>
                <p>{summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <h3>Tech stack</h3>
      <TechStack />
      <h3 id="services">Services</h3>
      <Services />
    </section>
  );
}
