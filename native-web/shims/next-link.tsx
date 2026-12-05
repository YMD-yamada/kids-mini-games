import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { goTo } from "../hash-route";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
};

// next/link の代わり（スマホアプリ版だけで使う）
export default function Link({ href, prefetch, replace, scroll, onClick, children, ...rest }: Props) {
  void prefetch;
  void scroll;
  const internal = href.startsWith("/");
  return (
    <a
      {...rest}
      href={internal ? `#${href}` : href}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || !internal) return;
        e.preventDefault();
        goTo(href, replace);
      }}
    >
      {children}
    </a>
  );
}
