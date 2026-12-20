import { email, links } from "./Home";
import { FiMail } from "react-icons/fi";

export default function Contact() {
  return (
    <footer id="contact">
      <div className="container">
        <h2>Get in touch</h2>
        <p>Have a backend problem or an app idea? Email me and I’ll reply within a few days.</p>
        <a className="email" href={"mailto:" + email}><FiMail />{email}</a>
        <div className="end">
          <span>© {new Date().getFullYear()} Priyansh Kashyap</span>
          <div className="links">
            <a href={links.github}>GitHub</a>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.instagram}>Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
