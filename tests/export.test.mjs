import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const home = await readFile("out/index.html", "utf8");

test("MS links to the homepage without a fragment", async () => {
  const pages = [home, await readFile("out/blog.html", "utf8")];
  for (const page of pages) {
    const link = page.match(/<a [^>]*class="site-wordmark"[^>]*>/)?.[0];
    assert.ok(link);
    assert.match(link, /href="\/"/);
  }
});

test("View CV opens the supplied PDF directly in a new tab", async () => {
  const link = home.match(/<a [^>]*>View CV/)?.[0];
  assert.ok(link);
  assert.match(link, /href="\/Momen-Salama-CV\.pdf"/);
  assert.match(link, /target="_blank"/);
  const pdf = await readFile("out/Momen-Salama-CV.pdf");
  assert.equal(pdf.toString("ascii", 0, 5), "%PDF-");
  assert.deepEqual(pdf, await readFile("public/Momen-Salama-CV.pdf"));
});

test("Shared and previous CV links redirect to the current PDF", async () => {
  const redirects = await readFile("out/_redirects", "utf8");
  assert.match(redirects, /^\/cv \/Momen-Salama-CV\.pdf 302$/m);
  assert.match(redirects, /^\/Momen-Salama-Frontend\.pdf \/Momen-Salama-CV\.pdf 302$/m);
  await assert.rejects(readFile("out/Momen-Salama-Frontend.pdf"), { code: "ENOENT" });
  assert.ok(home.includes("<title>Momen Salama | Full-stack Engineer</title>"));
});

test("The skills list limits backend tools without hiding the projects’ own stacks", () => {
  const skills = home.match(/<dl class="skills-list">([\s\S]*?)<\/dl>/)?.[1];
  assert.ok(skills);
  assert.match(skills, /<dt>Frontend<\/dt><dd>TypeScript, JavaScript, React, Next\.js, Vue\.js, HTML, CSS, Tailwind CSS<\/dd>/);
  assert.match(skills, /<dt>Backend and data<\/dt><dd>Node\.js, REST APIs, PostgreSQL<\/dd>/);
  assert.doesNotMatch(skills, /Prisma|WebSockets/);
  assert.match(home, /<li>Prisma<\/li>/);
  assert.match(home, /<li>WebSockets<\/li>/);
});

test("Case studies show the same technology list on the card and detail page", async () => {
  const links = [...home.matchAll(/href="(\/case-studies\/[\w-]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.ok(links.length >= 2);
  for (const [, path, card] of links) {
    const article = await readFile(`out${path}.html`, "utf8");
    const list = card.match(/<ul class="tech-list"[^>]*>.+?<\/ul>/s)?.[0];
    assert.ok(list && article.includes(list), path);
  }
});
