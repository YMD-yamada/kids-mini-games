<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## あそびじま（このリポジトリ）
- ネットなしで全部使えること（2026-12-04 ymd）。スマホアプリ版（iOS/Android、Expo SDK 57）は `native/`。
- アプリ版の画面は Next.js ではなく `native-web/`（Vite）から作る。中身は同じ部品（app/page.tsx・components・lib）で、`next/link`・`next/navigation` は `native-web/shims/` の代わりに差し替え、ページの切り替えは `#/islands/<id>`。
- `npm run native:web` で1ファイルの画面を `native/src/appHtml.generated.ts` に書き出し、WebView でネットなしに開く。読み上げは `lib/native.ts` で端末の声（expo-speech）へ渡す。
- フォントは使う文字だけに絞って `native/fonts/` に同梱（`python scripts/native-fonts.py <TTFのフォルダ>` で作り直す）。
- Android の APK は GitHub Actions「スマホアプリ（Android）を作る」が作り、リリース「android-preview」に置く（スマホで押すだけでダウンロード）。作業記録は `docs/作業記録.md`。
