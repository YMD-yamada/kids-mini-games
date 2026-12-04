import { useSyncExternalStore } from "react";

// スマホアプリ版は1ファイルの画面なので、ページの切り替えは「#/islands/reflex」のような印で行う
function read(): string {
  const h = window.location.hash.replace(/^#/, "");
  return h.startsWith("/") ? h : "/";
}

function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

export function useHashPath(): string {
  return useSyncExternalStore(subscribe, read, () => "/");
}

export function goTo(path: string, replace = false) {
  const target = `#${path.startsWith("/") ? path : `/${path}`}`;
  if (replace) window.location.replace(target);
  else window.location.hash = target;
  window.scrollTo(0, 0);
}
