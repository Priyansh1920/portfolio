import { useEffect, useLayoutEffect, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import resume from "./assets/Priyansh_SDE1.pdf";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { Articles, ArticlePage, ArticleIndex } from "./components/Articles";
import { posts } from "./posts";
import "./App.css";

const sections = ["home", "articles", "projects", "about", "contact"];

function Header({ reading }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (reading) return;
    const update = () => {
      const bottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
      const current = sections.filter(id => document.getElementById(id)?.getBoundingClientRect().top <= 150);
      setActive(bottom ? "contact" : current.pop() || "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [reading]);

  return (
    <header onKeyDown={event => event.key === "Escape" && setOpen(false)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <div className="container bar" onClick={event => { if (event.target.closest("a")) setOpen(false); }}>
        <a className="brand" href="#home">
          <img width="33" height="28" src={process.env.PUBLIC_URL + "/mark.svg"} alt="" />
          Priyansh Kashyap
        </a>
        <nav id="navigation" className={open ? "open" : ""} aria-label="Portfolio">
          {sections.map(id => (
            <a key={id} href={"#" + id} aria-current={(reading ? "articles" : active) === id ? "location" : undefined}>{id}</a>
          ))}
        </nav>
        <a className="button outline" download="Priyansh_Kashyap_Resume.pdf" href={resume}>
          <FiDownload /> Resume
        </a>
        <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="navigation"
          className="menu" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      </div>
    </header>
  );
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const post = posts.find(p => hash === "#articles/" + p.slug);
  const index = hash === "#articles/all";
  const reading = Boolean(post || index);

  useEffect(() => {
    const navigate = () => setHash(window.location.hash);
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useLayoutEffect(() => {
    document.title = post ? post.title + " | Priyansh Kashyap" :
      index ? "Articles | Priyansh Kashyap" : "Priyansh Kashyap | Backend Engineer";
    if (reading) {
      window.scrollTo(0, 0);
      document.querySelector("main").focus({ preventScroll: true });
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, index, post, reading]);

  return (
    <>
      <Header reading={reading} />
      <main tabIndex={-1}>
        {post ? <ArticlePage post={post} /> : index ? <ArticleIndex /> :
          <><Home /><Articles /><Projects /><About /></>}
      </main>
      <Contact />
    </>
  );
}
