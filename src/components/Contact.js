import { Socials, email } from "./Home";
import { FiMail } from "react-icons/fi";

export default function Contact() {
  return (
    <footer id="contact">
      <div className="container">
        <h2>Get in touch</h2>
        <a className="email" href={"mailto:" + email}><FiMail />{email}</a>
        <div className="end">
          <span>© {new Date().getFullYear()} Priyansh Kashyap</span>
          <Socials footer />
        </div>
      </div>
    </footer>
  );
}
