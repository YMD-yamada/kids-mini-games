import { goTo, useHashPath } from "../hash-route";

// next/navigation の代わり（スマホアプリ版だけで使う）
export function useRouter() {
  return {
    push: (path: string) => goTo(path),
    replace: (path: string) => goTo(path, true),
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    refresh: () => undefined,
    prefetch: () => undefined,
  };
}

export function usePathname(): string {
  return useHashPath();
}

export function notFound(): never {
  goTo("/", true);
  throw new Error("not found");
}
