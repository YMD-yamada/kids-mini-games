// スマホアプリ版（native/）に入れる画面を作る。
// 1) vite.native.config.ts で、JS と CSS を全部入れた 1 ファイルの HTML を作る
// 2) ネットに取りに行くもの（Google Fonts）を外し、文字を絞ったフォントを中に入れる
// 3) native/src/appHtml.generated.ts に書き出す（アプリはこれをネットなしで開く）
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
execSync('npx vite build --config vite.native.config.ts', { cwd: root, stdio: 'inherit' })

let html = readFileSync(join(root, 'dist-native', 'index.html'), 'utf8')
html = html.replace(/@import\s*(?:url\()?\s*["']https:\/\/fonts\.googleapis\.com[^"']*["']\s*\)?\s*;/g, '')
if (/fonts\.googleapis|https?:\/\/[^"'\s)]*\.(css|js)\b/.test(html)) {
  throw new Error('ネットに取りに行く設定が HTML に残っています')
}

const fontDir = join(root, 'native', 'fonts')
const face = (family, file, weight) => {
  const b64 = readFileSync(join(fontDir, file)).toString('base64')
  return `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${b64}) format('woff2')}`
}
const fonts = [
  face('M PLUS Rounded 1c', 'mplus-rounded-400.woff2', '400'),
  face('M PLUS Rounded 1c', 'mplus-rounded-500.woff2', '500'),
  face('M PLUS Rounded 1c', 'mplus-rounded-700.woff2', '700'),
  face('M PLUS Rounded 1c', 'mplus-rounded-800.woff2', '800 900'),
  face('Noto Sans JP', 'noto-sans-jp.woff2', '100 900'),
].join('')

// 中身はすべてこの HTML の中。外へは何も取りに行かない
const csp =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; " +
  "img-src data: blob:; media-src data: blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"

html = html.replace(
  '<head>',
  `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />\n    <style>${fonts}</style>`,
)

const out = join(root, 'native', 'src', 'appHtml.generated.ts')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(
  out,
  `// 自動生成（npm run native:web）。手で直さない。\nconst appHtml: string = ${JSON.stringify(html)}\nexport default appHtml\n`,
)
console.log(`native/src/appHtml.generated.ts を書き出しました（${Math.round(Buffer.byteLength(html) / 1024)} KB）`)
