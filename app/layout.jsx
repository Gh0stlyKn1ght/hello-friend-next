import "./style.css";
export const metadata = { title: { default: "Hello Friend", template: "%s | Hello Friend" } };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <a className="brand" href="/">
            hello friend
            <i aria-hidden="true" />
          </a>
          <nav aria-label="Main navigation">
            <a href="/archive/">Archive</a>
            <a href="/showcase/">Showcase</a>
            <a href="/about/">About</a>
          </nav>
        </header>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
