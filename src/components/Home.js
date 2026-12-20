import { FiFolder, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export const email = "kashyappriyansh909@gmail.com";

export const links = {
  github: "https://github.com/Priyansh1920",
  linkedin: "https://www.linkedin.com/in/priyansh-kashyap-877140250",
  instagram: "https://www.instagram.com/priyanshkashyap9/"
};

function SystemSketch() {
  return (
    <figure className="sketch cover">
      <div className="sketch-bar"><span>what I work on</span><span>one request, end to end</span></div>
      <svg role="img" aria-label="Diagram of a request path: a client calls a CDN for assets and an API, which reads from a cache and Postgres and hands work to a queue"
        viewBox="0 0 520 350" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        <path d="M72 162V82h124" stroke="var(--teal)" strokeOpacity=".6" strokeDasharray="3 4" />
        <path d="M120 190h76" stroke="var(--accent)" />
        <path d="M324 180h34v-64h30" stroke="var(--amber)" strokeOpacity=".7" />
        <path d="M324 200h34v64h30" stroke="var(--blue)" strokeOpacity=".7" />
        <path d="M262 218v62" stroke="var(--faint)" strokeOpacity=".7" strokeDasharray="3 4" />
        <circle cx="196" cy="190" r="3" fill="var(--accent)" />
        <circle cx="196" cy="82" r="3" fill="var(--teal)" />
        <circle cx="388" cy="116" r="3" fill="var(--amber)" />
        <circle cx="388" cy="264" r="3" fill="var(--blue)" />
        <circle cx="262" cy="280" r="3" fill="var(--faint)" />
        <text x="84" y="74" className="label">assets</text>
        <text x="130" y="180" className="label">json</text>
        <rect x="24" y="162" width="96" height="56" rx="10" fill="var(--panel)" stroke="#3a3a48" />
        <text x="72" y="195" fill="var(--soft)">client</text>
        <rect x="200" y="58" width="124" height="48" rx="10" fill="var(--panel)" stroke="var(--teal)" strokeOpacity=".8" />
        <text x="262" y="87" fill="var(--teal)">cdn</text>
        <rect x="200" y="162" width="124" height="56" rx="10" fill="#1a1729" stroke="var(--accent)" />
        <text x="262" y="195" fill="var(--ink)" fontWeight="500">api</text>
        <rect x="392" y="92" width="108" height="48" rx="10" fill="var(--panel)" stroke="var(--amber)" strokeOpacity=".8" />
        <text x="446" y="121" fill="var(--amber)">cache</text>
        <rect x="392" y="240" width="108" height="48" rx="10" fill="var(--panel)" stroke="var(--blue)" strokeOpacity=".8" />
        <text x="446" y="269" fill="var(--blue)">postgres</text>
        <rect x="200" y="284" width="124" height="48" rx="10" fill="var(--panel)" stroke="#3a3a48" />
        <text x="262" y="313" fill="var(--muted)">queue</text>
      </svg>
      <figcaption>My <a href="#articles">articles</a> each take one hop of this path: caching, CDNs and latency.</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <section className="hero" id="home">
      <div className="container intro">
        <div>
          <p className="availability">Available for work</p>
          <h1>Hi, I’m <span>Priyansh</span></h1>
          <p className="role">Backend Engineer <span>at</span> <a href="https://www.digantara.co.in/">Digantara</a></p>
          <p className="bio">I build APIs and mobile apps, and write about the system design decisions behind them.</p>
          <div className="actions">
            <a className="button primary" href="#projects"><FiFolder /> View projects</a>
            <div className="socials">
              <a href={links.github} aria-label="GitHub"><FaGithub /></a>
              <a href={links.linkedin} aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href={"mailto:" + email} aria-label="Email Priyansh"><FiMail /></a>
            </div>
          </div>
        </div>
        <SystemSketch />
      </div>
    </section>
  );
}
