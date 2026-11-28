import { posts, Index } from "./content";
export default function Home() {
  const entries = posts();
  const feature = entries[0];
  return (
    <>
      {feature && (
        <section className="hero">
          <div>
            <time>{feature.date}</time>
            <h1>{feature.title}</h1>
            <p>{feature.description}</p>
            <a className="cta" href={"/" + feature.slug + "/"}>
              Read the entry ↗
            </a>
          </div>
          {feature.cover && <img src={"/" + feature.cover} alt="" />}
        </section>
      )}
      <section className="listing">
        <h2>Journal index</h2>
        <Index entries={entries} />
      </section>
    </>
  );
}
