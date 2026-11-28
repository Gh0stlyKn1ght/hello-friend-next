import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import toml from "@iarna/toml";

const root = path.resolve("../exampleSite/content");

export function documentAt(slug) {
  const raw = fs.readFileSync(path.join(root, slug + ".md"), "utf8");
  const options = raw.startsWith("+++")
    ? { delimiters: "+++", language: "toml", engines: { toml: toml.parse } }
    : {};
  const { data, content } = matter(raw, options);
  return {
    ...data,
    slug,
    content,
    date: data.date ? new Date(data.date).toISOString().slice(0, 10) : "",
  };
}

export function posts() {
  return fs
    .readdirSync(path.join(root, "post"))
    .filter((name) => name.endsWith(".md"))
    .map((name) => documentAt("post/" + name.slice(0, -3)))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function Index({ entries }) {
  return (
    <ol className="index">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <a href={"/" + entry.slug + "/"}>
            <time>{entry.date}</time>
            <strong>{entry.title}</strong>
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
