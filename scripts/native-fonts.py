"""スマホアプリ版（ネットなし）用に、アプリで使う文字だけのフォントを作る。

使い方: python scripts/native-fonts.py <Google Fonts の TTF を置いたフォルダ>
（MPLUSRounded1c-Regular/Medium/Bold/ExtraBold.ttf, NotoSansJP[wght].ttf）
画面の文に新しい漢字が増えたら、もう一度実行して native/fonts をコミットする。
"""
import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

root = pathlib.Path(__file__).resolve().parent.parent
src_dir = pathlib.Path(sys.argv[1])
out = root / "native" / "fonts"
out.mkdir(parents=True, exist_ok=True)

text = ""
for folder in ("app", "components", "lib", "native-web"):
    for p in (root / folder).rglob("*"):
        if p.suffix in {".ts", ".tsx", ".css", ".html"}:
            text += p.read_text(encoding="utf-8")
chars = set(text)
chars |= {chr(c) for c in range(0x20, 0x7F)}
chars |= {chr(c) for c in range(0x3000, 0x3100)}  # 記号・ひらがな・カタカナ
chars |= {chr(c) for c in range(0xFF01, 0xFF5F)}  # 全角英数
jp = "".join(sorted(chars))

jobs = [
    ("MPLUSRounded1c-Regular.ttf", "mplus-rounded-400.woff2"),
    ("MPLUSRounded1c-Medium.ttf", "mplus-rounded-500.woff2"),
    ("MPLUSRounded1c-Bold.ttf", "mplus-rounded-700.woff2"),
    ("MPLUSRounded1c-ExtraBold.ttf", "mplus-rounded-800.woff2"),
    ("NotoSansJP[wght].ttf", "noto-sans-jp.woff2"),
]
for src, dst in jobs:
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    font = TTFont(src_dir / src)
    sub = subset.Subsetter(opts)
    sub.populate(text=jp)
    sub.subset(font)
    font.flavor = "woff2"
    font.save(out / dst)
    print(dst, (out / dst).stat().st_size // 1024, "KB")
