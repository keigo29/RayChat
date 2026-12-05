"""ホーム画面のアイコン（icon-180/192/512.png）を、icon.svg から作る。字は CP Mono（CPMono_v07 Plain）

Ray の venv（Playwright が入っている）で動かす：
    ~/actionwithvoice/desk/.venv/bin/python ~/RayChat/make-icons.py

CP Mono は、Mac に入っているもの（CPMono_v07 Plain）か、Ray の desk/ray/ui/fonts/CPMono_v07_Plain.otf を使う。
どちらも無ければ、作らずに止まる（別の字で作らない）。
"""
import base64
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
SIZES = (180, 192, 512)
FONT_FILES = [Path(p).expanduser() for p in (
    "~/actionwithvoice/desk/ray/ui/fonts/CPMono_v07_Plain.otf",
    "~/Library/Fonts/CPMono_v07_Plain.otf", "/Library/Fonts/CPMono_v07_Plain.otf",
    "~/Library/Fonts/CPMono_v07 Plain.otf", "/Library/Fonts/CPMono_v07 Plain.otf",
)]


def main() -> int:
    local = "local('CPMono_v07 Plain'), local('CPMono_v07Plain'), local('CPMono_v07-Plain')"
    found = next((f for f in FONT_FILES if f.exists()), None)
    data = base64.b64encode(found.read_bytes()).decode() if found else ""  # ファイルは中身を渡す（ページからは開けないため）
    svg = (HERE / "icon.svg").read_text(encoding="utf-8")
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for n in SIZES:
            page = browser.new_page(viewport={"width": n, "height": n})
            page.set_content(f'<html><body style="margin:0">{svg.replace("<svg ", f"<svg width={n!r} height={n!r} ".replace(chr(39), chr(34)), 1)}</body></html>')
            ok = page.evaluate("""async ([local, data]) => {
                const tries = [local];
                if (data) tries.push(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer);
                for (const src of tries) {
                  try { const f = new FontFace("CP Mono", src); await f.load(); document.fonts.add(f); return true; }
                  catch (e) { /* 次を試す */ }
                }
                return false;
            }""", [local, data])
            if not ok:
                print("CP Mono が見つかりません。Mac に CPMono_v07 Plain を入れるか、"
                      "Ray の desk/ray/ui/fonts/ に CPMono_v07_Plain.otf を置いてください", file=sys.stderr)
                return 1
            page.wait_for_timeout(100)
            page.screenshot(path=str(HERE / f"icon-{n}.png"))
            print(f"icon-{n}.png を作りました")
        browser.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
