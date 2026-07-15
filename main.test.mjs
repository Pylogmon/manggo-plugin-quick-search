import assert from "node:assert/strict";
import test from "node:test";

import { SEARCH_ENGINES, canQuickSearch, quickSearch } from "./main.js";

test("precheck only accepts non-empty string selections", () => {
  assert.equal(canQuickSearch(" Manggo "), true);
  assert.equal(canQuickSearch("  \n\t "), false);
  assert.equal(canQuickSearch(null), false);
});

test("quick search defaults to Google and trims the selected text", () => {
  let openedUrl;

  quickSearch("  hello world  ", {
    config: {},
    manggo: {
      openWithDefaultBrowser(url) {
        openedUrl = url;
      },
    },
  });

  const url = new URL(openedUrl);
  assert.equal(url.origin + url.pathname, "https://www.google.com/search");
  assert.equal(url.searchParams.get("q"), "hello world");
});

test("every configured search engine produces its expected query URL", () => {
  for (const [engineId, engine] of Object.entries(SEARCH_ENGINES)) {
    let openedUrl;

    quickSearch("快捷搜索", {
      config: { engine: engineId },
      manggo: {
        openWithDefaultBrowser(url) {
          openedUrl = url;
        },
      },
    });

    const url = new URL(openedUrl);
    assert.equal(url.origin + url.pathname, new URL(engine.url).origin + new URL(engine.url).pathname);
    assert.equal(url.searchParams.get(engine.queryParameter), "快捷搜索");
  }
});

test("quick search rejects empty selections and unknown engines", () => {
  const manggo = { openWithDefaultBrowser() {} };

  assert.throws(() => quickSearch("   ", { manggo }), /请选择要搜索的文本/);
  assert.throws(
    () => quickSearch("text", { config: { engine: "unknown" }, manggo }),
    /不支持的搜索引擎/,
  );
});
