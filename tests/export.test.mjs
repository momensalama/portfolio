import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const home = await readFile("out/index.html", "utf8");

test("Home and /portfolio expose the same full-stack preview without JavaScript", async () => {
  const origin = "https://momensalama.pages.dev";
  const share = await readFile("out/portfolio.html", "utf8");
  const image = "/momen-salama-full-stack.png";
  const title = "Momen Salama | Full-stack Engineer";
  for (const [page, path] of [[home, ""], [share, "/portfolio"]]) {
    const head = page.split("</head>")[0];
    const tags = [...head.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)];
    function value(key) {
      const matches = tags.filter(([, name]) => name === key);
      assert.equal(matches.length, 1, `${path || "/"} should have one ${key}`);
      return matches[0][2];
    }
    assert.equal(value("og:url"), origin + path);
    assert.ok(head.includes(`<link rel="canonical" href="${origin}"`));
    assert.equal(value("twitter:card"), "summary_large_image");
    for (const platform of ["og", "twitter"]) {
      assert.equal(value(platform + ":title"), title);
      assert.match(value(platform + ":description"), /full-stack engineer/i);
      assert.equal(value(platform + ":image"), origin + image);
      assert.match(value(platform + ":image:alt"), /Momen Salama/);
    }
    assert.equal(value("og:image:secure_url"), origin + image);
    assert.equal(value("og:image:type"), "image/png");
    assert.equal(value("og:image:width"), "1200");
    assert.equal(value("og:image:height"), "630");
    assert.match(page, /<h1 id="intro-title">I build complete features/);
  }
  const card = await readFile("out" + image);
  assert.equal(card.toString("ascii", 1, 4), "PNG");
  assert.equal(card.readUInt32BE(16), 1200);
  assert.equal(card.readUInt32BE(20), 630);
  assert.deepEqual(card, await readFile("out/opengraph-image-v2.png"));
});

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
