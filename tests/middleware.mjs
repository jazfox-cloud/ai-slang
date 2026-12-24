import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequest } from "../functions/_middleware.js";

async function run(url) {
  return onRequest({
    request: new Request(url),
    next: () => new Response("next", { status: 200 })
  });
}

const oldTerm = await run("https://ai-slang.com/terms/agentic.html?source=gsc");
assert.equal(oldTerm.status, 301);
assert.equal(oldTerm.headers.get("location"), "https://ai-slang.com/terms/agentic?source=gsc");

const oldArticleOnWww = await run("https://www.ai-slang.com/articles/what-is-ai-slang.html");
assert.equal(oldArticleOnWww.status, 301);
assert.equal(oldArticleOnWww.headers.get("location"), "https://ai-slang.com/articles/what-is-ai-slang");

const oldHome = await run("https://ai-slang.com/index.html");
assert.equal(oldHome.status, 301);
assert.equal(oldHome.headers.get("location"), "https://ai-slang.com/");

const zhHomeAlias = await run("https://ai-slang.com/zh");
assert.equal(zhHomeAlias.status, 301);
assert.equal(zhHomeAlias.headers.get("location"), "https://ai-slang.com/zh/");

const zhHomeHtml = await run("https://ai-slang.com/zh/index.html");
assert.equal(zhHomeHtml.status, 301);
assert.equal(zhHomeHtml.headers.get("location"), "https://ai-slang.com/zh/");

for (const legacyDisclosure of [
  "https://ai-slang.com/terms/ai-generated-content-disclosure",
  "https://ai-slang.com/terms/ai-generated-content-disclosure.html",
  "https://ai-slang.com/terms/ai-content-disclosure.html"
]) {
  const response = await run(legacyDisclosure);
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://ai-slang.com/terms/ai-content-disclosure");
}

const legacyTermsPage = await run("https://ai-slang.com/terms.html");
assert.equal(legacyTermsPage.status, 301);
assert.equal(legacyTermsPage.headers.get("location"), "https://ai-slang.com/terms-of-use");

const legacyTermsAlias = await run("https://ai-slang.com/terms?source=gsc");
assert.equal(legacyTermsAlias.status, 301);
assert.equal(legacyTermsAlias.headers.get("location"), "https://ai-slang.com/terms-of-use?source=gsc");

const unknownTerm = await onRequest({
  request: new Request("https://ai-slang.com/terms/not-a-published-term"),
  next: () => new Response("not found", { status: 404 })
});
assert.equal(unknownTerm.status, 404);

const canonical = await run("https://ai-slang.com/terms/agentic");
assert.equal(canonical.status, 200);

const redirects = readFileSync("_redirects", "utf8");
for (const rule of [
  "/index.html / 301",
  "/zh /zh/ 301",
  "/zh/index.html /zh/ 301",
  "/terms.html /terms-of-use 301",
  "/articles/:slug.html /articles/:slug 301",
  "/terms/:slug.html /terms/:slug 301"
]) {
  assert.ok(redirects.split("\n").includes(rule), `Missing redirect rule: ${rule}`);
}

console.log("Validated canonical host and legacy .html redirects.");
