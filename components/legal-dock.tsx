"use client";

import { KidPanel } from "@/components/ui/kid-panel";
import { KidText } from "@/components/ui/kid-text";

const LINKS = [
  {
    href: "https://ymd-portfolio-site.pages.dev/legal/privacy",
    emoji: "🛡️",
    hiragana: "ほご",
    standard: "ほご",
  },
  {
    href: "https://ymd-portfolio-site.pages.dev/legal/terms",
    emoji: "📜",
    hiragana: "やくそく",
    standard: "やくそく",
  },
  {
    href: "https://ymd-portfolio-site.pages.dev/legal/support",
    emoji: "✉️",
    hiragana: "といあわせ",
    standard: "といあわせ",
  },
] as const;

export function LegalDock() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 sm:px-6">
      <details className="group text-center">
        <summary className="mx-auto inline-flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full px-4 text-xs font-bold text-slate-500">
          🔒 おとなの方へ（ほご・やくそく・といあわせ・応援・ご意見）
        </summary>
      <KidPanel variant="sky" className="mt-2 text-left">
        <KidText
          as="p"
          hiragana="なまえも ばしょも あつめないよ"
          standard="アカウントなし。名前・位置はあつめません。"
          picture={<span className="block text-center text-2xl">🛡️</span>}
          className="text-center font-display text-sm font-bold text-slate-600"
        />
        <nav
          className="mt-3 grid grid-cols-3 gap-1.5 rounded-2xl bg-white/80 p-1.5 ring-1 ring-sky-200"
          aria-label="ほうりつ"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              rel="noopener noreferrer"
              className="flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl bg-white px-1 py-2 text-slate-800 ring-2 ring-orange-200 hover:bg-orange-50"
            >
              <span className="text-xl leading-none" aria-hidden>
                {link.emoji}
              </span>
              <KidText
                as="span"
                hiragana={link.hiragana}
                standard={link.standard}
                picture={<span className="text-base">{link.emoji}</span>}
                className="text-[0.7rem] font-bold leading-tight sm:text-xs"
                srOnlyInPicture={false}
              />
            </a>
          ))}
        </nav>
        <p className="mt-3 text-center text-[0.7rem] text-slate-500">
          保護者の方へ：無料・広告なしで続けるための応援は{" "}
          <a
            href="https://ko-fi.com/ymdapps"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Ko-fi
          </a>{" "}
          から受け付けています。
        </p>
        <p className="mt-2 text-center text-[0.7rem] text-slate-500">
          「こんなあそびがほしい」などのご意見は{" "}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdj0JGplGE4e5N6ROmAaeojQZ1PVVADmL-7L0voqV3DED5pWA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            ご意見フォーム
          </a>
          （ログイン不要）へ。
        </p>
      </KidPanel>
      </details>
    </div>
  );
}
