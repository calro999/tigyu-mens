#!/usr/bin/env python3
"""JSX構文チェック: style={...} 潰れ等、生成ミスでビルドが落ちる形を検出する。
使い方: python3 check-jsx.py [ファイルまたはディレクトリ...]
引数なしなら src/ 配下の .tsx/.jsx を全走査。NGがあれば exit 1。
"""
import os, re, sys
BAD = [
    (re.compile(r"style=\{\s*[A-Za-z_$][\w$]*\s*:"), "style={key: 形式（style={{...}} の括弧潰れ）"),
    (re.compile(r"style=\{\s*\}"), "style={} 空（括弧潰れ）"),
    (re.compile(r"\{PR\}|\{KK\}|\{IT\}"), "プレースホルダ未置換"),
    (re.compile(r"style=\{\{[^}]*\}>(?!=)"), "style={{...}> 閉じ括弧不足の疑い"),
]
def check_text(name, s):
    errs = []
    for pat, msg in BAD:
        for m in pat.finditer(s):
            line = s.count("\n", 0, m.start()) + 1
            errs.append(f"{name}:{line}: {msg}: ...{s[max(0,m.start()-30):m.start()+40]!r}")
    return errs
def main():
    targets = sys.argv[1:] or (["src"] if os.path.isdir("src") else ["."])
    files = []
    for t in targets:
        if os.path.isdir(t):
            for root, dirs, fs in os.walk(t):
                dirs[:] = [d for d in dirs if d not in ("node_modules", ".next", "out", ".git", "dist", ".vercel", ".astro")]
                files += [os.path.join(root, f) for f in fs if f.endswith((".tsx", ".jsx"))]
        elif os.path.isfile(t):
            files.append(t)
        else:
            print(f"NG: 対象なし {t}"); return 1
    errs = []
    for f in files:
        errs += check_text(f, open(f, encoding="utf-8", errors="ignore").read())
    if errs:
        print("JSX CHECK FAILED")
        print("\n".join(errs[:50]))
        return 1
    print(f"JSX CHECK OK ({len(files)} files)")
    return 0
if __name__ == "__main__":
    sys.exit(main())
