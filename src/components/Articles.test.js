import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ArticleIndex, ArticlePage, Articles } from "./Articles";
import { posts } from "../posts";

test("every featured post has an article link and a cover", () => {
  render(<Articles />);
  for (const post of posts.slice(0, 3)) {
    expect(post.cover).toBeTruthy();
    expect(screen.getByText(post.title).closest("a")).toHaveAttribute("href", "#articles/" + post.slug);
  }
});

test("searches article text and code, then clears an empty search result", () => {
  render(<ArticleIndex />);
  const input = screen.getByRole("searchbox");
  const search = value => fireEvent.change(input, { target: { value } });
  search(" REDIS ");
  expect(screen.getByText("Caching strategies explained")).toBeInTheDocument();
  search("create table");
  expect(screen.getByText(/many-to-one/)).toBeInTheDocument();
  search("nothing-matches");
  fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
  expect(screen.getAllByRole("link")).toHaveLength(posts.length);
});

test("all posts have unique links and a working reading order", () => {
  const slugs = new Set(posts.map(p => p.slug));
  expect(slugs.size).toBe(posts.length);
  expect(slugs.has("all")).toBe(false);
  const { rerender } = render(<ArticlePage post={posts[0]} />);
  posts.forEach((post, i) => {
    rerender(<ArticlePage post={post} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(post.title);
    const next = posts[(i + 1) % posts.length];
    expect(screen.getByRole("link", { name: /Read next/ })).toHaveAttribute("href", "#articles/" + next.slug);
  });
});
