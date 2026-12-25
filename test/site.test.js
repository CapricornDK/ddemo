const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..", "public");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("page has a title, description and one h1", () => {
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+">/);
  assert.equal(html.match(/<h1[\s>]/g)?.length, 1);
});

test("local links and assets exist", () => {
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(refs.length > 0);
  for (const ref of refs.filter((r) => !/^https?:/.test(r))) {
    if (ref.startsWith("#")) {
      assert.ok(html.includes(`id="${ref.slice(1)}"`), `missing anchor ${ref}`);
    } else {
      assert.ok(fs.existsSync(path.join(root, ref)), `missing file ${ref}`);
    }
  }
});
