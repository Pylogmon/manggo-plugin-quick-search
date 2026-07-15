const DEFAULT_ENGINE = "google";

export const SEARCH_ENGINES = Object.freeze({
  google: {
    url: "https://www.google.com/search",
    queryParameter: "q",
  },
  bing: {
    url: "https://www.bing.com/search",
    queryParameter: "q",
  },
  baidu: {
    url: "https://www.baidu.com/s",
    queryParameter: "wd",
  },
  duckduckgo: {
    url: "https://duckduckgo.com/",
    queryParameter: "q",
  },
  sogou: {
    url: "https://www.sogou.com/web",
    queryParameter: "query",
  },
  so360: {
    url: "https://www.so.com/s",
    queryParameter: "q",
  },
  brave: {
    url: "https://search.brave.com/search",
    queryParameter: "q",
  },
});

export function canQuickSearch(selectedText) {
  return typeof selectedText === "string" && selectedText.trim().length > 0;
}

export function quickSearch(selectedText, options) {
  const query = typeof selectedText === "string" ? selectedText.trim() : "";
  if (!query) {
    throw new Error("请选择要搜索的文本。");
  }

  const engineId = options?.config?.engine || DEFAULT_ENGINE;
  const engine = SEARCH_ENGINES[engineId];
  if (!engine) {
    throw new Error(`不支持的搜索引擎：${engineId}`);
  }

  if (typeof options?.manggo?.openWithDefaultBrowser !== "function") {
    throw new Error("当前环境无法打开默认浏览器。");
  }

  const url = new URL(engine.url);
  url.searchParams.set(engine.queryParameter, query);
  options.manggo.openWithDefaultBrowser(url.toString());
}
