import { FiFolder, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import night from "../assets/night.webp";

export const email = "kashyappriyansh909@gmail.com";

export function Socials({ footer = false }) {
  return (
    <div className="socials">
      <a href="https://github.com/Priyansh1920" aria-label="GitHub"><FaGithub /></a>
      <a href="https://www.linkedin.com/in/priyansh-kashyap-877140250" aria-label="LinkedIn"><FaLinkedinIn /></a>
      {footer ? <a href="https://www.instagram.com/priyanshkashyap9/" aria-label="Instagram"><FaInstagram /></a> :
        <a href={"mailto:" + email} aria-label="Email Priyansh"><FiMail /></a>}
    </div>
  );
}

export default function Home() {
  return (
    <section className="hero" id="home">
      <div className="scene"><img alt="" fetchPriority="high" src={night} /></div>
      <div className="container intro">
        <p className="availability">Available for work</p>
        <h1>Hi, I’m <span>Priyansh</span></h1>
        <p className="role">Backend Engineer <span>at</span> <a href="https://www.digantara.co.in/">Digantara</a></p>
        <p className="bio">I build APIs and mobile apps, and write about the system design decisions behind them.</p>
        <div className="actions">
          <a className="button primary" href="#projects"><FiFolder /> View projects</a>
          <Socials />
        </div>
      </div>
    </section>
  );
}
