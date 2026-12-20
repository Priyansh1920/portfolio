import { useState } from "react";
import { FiClock, FiGrid, FiSearch } from "react-icons/fi";
import { posts } from "../posts";
import { covers } from "./Covers";

function Metadata({ post }) {
  const words = [post.intro, ...post.sections.flat()].map(x => x.code || x).join(" ").split(/\s+/).length;
  return (
    <div className="metadata">
      <span>{post.topic}</span><FiClock />{Math.ceil(words / 180)} min read
    </div>
  );
}

export function Articles() {
  return (
    <section id="articles" className="container block">
      <div className="heading">
        <h2>Articles</h2>
        <a href="#articles/all" className="more">View all articles <span aria-hidden="true">→</span></a>
      </div>
      <div className="cards">
        {posts.slice(0, 3).map(post => (
          <a key={post.slug} href={"#articles/" + post.slug} className={"card " + post.cover}>
            <div className="cover">{covers[post.cover]}</div>
            <div className="details">
              <Metadata post={post} />
              <h3>{post.title}</h3>
              <p>{post.intro}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ArticleIndex() {
  const [query, setQuery] = useState("");
  const matches = posts.filter(post =>
    [post.topic, post.title, post.intro, ...post.sections.flat()].map(part => part.code || part).join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  return (
    <section className="container library">
      <h1>Articles</h1>
      <p>Short notes on system design and the apps I’ve worked on.</p>
      <label className="search"><FiSearch />
        <input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      {matches.map(post => (
        <a className="entry" key={post.slug} href={"#articles/" + post.slug}>
          <Metadata post={post} />
          <h2>{post.title}</h2>
          <p>{post.intro}</p>
        </a>
      ))}
      {!matches.length && <p role="status">No matches. <button className="more" onClick={() => setQuery("")}>Clear search</button></p>}
    </section>
  );
}

export function ArticlePage({ post }) {
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  return (
    <article className="container library">
      <a className="more" href="#articles/all"><FiGrid /> All articles</a>
      <h1>{post.title}</h1>
      <Metadata post={post} />
      <p className="lead">{post.intro}</p>
      {post.sections.map(([heading, ...paragraphs]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map((line, i) => line.code ?
            <pre key={i}><code>{line.code}</code></pre> : <p key={i}>{line}</p>)}
        </section>
      ))}
      {post.reference && <a className="reference" href={post.reference[1]}>{post.reference[0]}</a>}
      <a className="entry" href={"#articles/" + next.slug}>Read next<h2>{next.title}</h2></a>
    </article>
  );
}
