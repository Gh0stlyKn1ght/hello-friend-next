import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const asset = (path) => readFile(new URL(`../out/${path}`, import.meta.url));
const html = async (path = "") => (await asset(`${path}index.html`)).toString();

test("home exports the featured entry, archive link and site icon", async () => {
  const page = await html();
  assert.match(page, /<h1>Hello Friend<\/h1>/);
  assert.match(page, /href="\/post\/hello\/"/);
  assert.match(page, /href="\/archive\/"/);
  assert.match(page, /rel="icon"[^>]*href="\/icon.svg/);
});

test("both archive URLs list the entry", async () => {
  for (const route of ["archive/", "post/"]) {
    const page = await html(route);
    assert.match(page, /<h1>Archive<\/h1>/);
    assert.match(page, /href="\/post\/hello\/"/);
  }
});

test("article renders source Markdown and exports the local media", async () => {
  const page = await html("post/hello/");
  assert.match(page, /<article>/);
  assert.match(page, /<blockquote>/);
  assert.match(page, /src="\/img\/hello.jpg"/);
  assert.ok((await asset("img/hello.jpg")).length > 0);
  assert.ok((await asset("Inter-Regular.woff2")).length > 0);
  assert.ok((await asset("icon.svg")).length > 0);
});

test("About and Showcase are independently available", async () => {
  assert.match(await html("about/"), /<h1>About<\/h1>/);
  assert.match(await html("showcase/"), /<h1>Showcase<\/h1>/);
});
