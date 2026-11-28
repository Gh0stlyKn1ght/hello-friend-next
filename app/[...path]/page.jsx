import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { posts, documentAt, Index } from "../content";
export const dynamicParams = false;
export function generateStaticParams() {
  return ["archive", "post", "showcase", "about", ...posts().map((p) => p.slug)].map((s) => ({
    path: s.split("/"),
  }));
}
function isIndex(slug) {
  return slug === "archive" || slug === "post";
}
export async function generateMetadata({ params }) {
  const slug = (await params).path.join("/");
  return { title: isIndex(slug) ? "Archive" : documentAt(slug).title };
}
export default async function Page({ params }) {
  const slug = (await params).path.join("/");
  if (isIndex(slug))
    return (
      <section className="listing">
        <h1>Archive</h1>
        <Index entries={posts()} />
      </section>
    );
  const entry = documentAt(slug);
  return (
    <article>
      <div className="reader">
        {(entry.author || entry.date) && (
          <p className="meta">
            {entry.author}
            {entry.author && entry.date && " · "}
            {entry.date && <time dateTime={entry.date}>{entry.date}</time>}
          </p>
        )}
        <h1>{entry.title}</h1>
        {entry.cover && <img className="cover" src={"/" + entry.cover} alt="" />}
        <Markdown remarkPlugins={[gfm]}>{entry.content}</Markdown>
      </div>
    </article>
  );
}
