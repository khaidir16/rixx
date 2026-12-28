"""Uji browser untuk hasil build di out/. Jalankan: npm run test:browser"""
import functools
import http.server
import sys
import threading
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent / "out"
BASE_PATH = "/rixx"
WIDTHS = (320, 375, 768, 1024, 1440, 1920)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def translate_path(self, path):
        return super().translate_path(path.removeprefix(BASE_PATH))


def check_layout(page, url, shots):
    for width in WIDTHS:
        page.set_viewport_size({"width": width, "height": 900})
        page.goto(url, wait_until="networkidle")
        overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        assert overflow <= 0, f"halaman melebar {overflow}px pada {width}px"
        if shots:
            for image in page.locator("img").all():
                image.scroll_into_view_if_needed()
            page.wait_for_timeout(500)
            page.evaluate("scrollTo(0, 0)")
            page.wait_for_timeout(700)
            page.screenshot(path=shots / f"{width}-atas.png")
            page.screenshot(path=shots / f"{width}-penuh.png", full_page=True)


def check_research(page, url):
    page.set_viewport_size({"width": 1280, "height": 900})
    page.goto(url, wait_until="networkidle")
    links = page.locator(".riset a")
    targets = links.evaluate_all("els => els.map((el) => el.hash)")
    assert targets, "daftar riset di beranda kosong"
    links.last.click()
    page.wait_for_url(f"**/riset/{targets[-1]}")
    for target in targets:
        paper = page.locator(target)
        assert paper.locator("[data-abstrak=id]").is_visible(), f"abstrak {target} tidak tampil"
    page.get_by_role("button", name="English").click()
    for target in targets:
        assert page.locator(f"{target} [data-abstrak=en]").is_visible()
        assert page.locator(f"{target} [data-abstrak=id]").is_hidden()
    for width in WIDTHS:
        page.set_viewport_size({"width": width, "height": 900})
        overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        assert overflow <= 0, f"halaman riset melebar {overflow}px pada {width}px"


def check_order(page, url):
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(url, wait_until="networkidle")
    page.evaluate("window.open = (u) => { window.opened = u; return null; }")

    page.get_by_role("button", name="Kirim lewat WhatsApp").click()
    assert page.locator("#err-services").inner_text() == "Pilih minimal satu layanan."
    assert page.evaluate("window.opened") is None

    pick = page.get_by_role("button", name="Tambah ke nota: Pendampingan paper")
    pick.click()
    assert page.locator("input[value=paper]").is_checked()
    page.get_by_role("button", name="Hapus dari nota: Pendampingan paper").wait_for()
    page.locator(".bar").wait_for(state="visible")
    page.get_by_role("link", name="Lanjut isi nota").click()
    page.locator(".bar").wait_for(state="hidden")

    page.fill("#nama", "Rani")
    page.fill("#kebutuhan", "Cek metode & format")
    page.get_by_role("button", name="Kirim lewat WhatsApp").click()
    target = urlparse(page.evaluate("window.opened"))
    text = parse_qs(target.query)["text"][0]
    assert target.netloc == "wa.me" and target.path == "/6285750281871"
    assert "saya Rani" in text and "Pendampingan paper" in text and "metode & format" in text


def check_draft(page, url):
    page.goto(f"{url}riset/", wait_until="networkidle")
    page.goto(url, wait_until="networkidle")
    assert page.input_value("#nama") == "Rani", "draf nota hilang setelah pindah halaman"
    assert page.locator("input[value=paper]").is_checked()


def check_motion(browser, url):
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    page.goto(url, wait_until="networkidle")
    assert page.locator("[data-gerak=tunggu]").count() > 0, "animasi gulir tidak aktif"
    height = page.evaluate("document.documentElement.scrollHeight")
    for top in range(0, height, 400):
        page.evaluate("(y) => scrollTo({ top: y, behavior: 'instant' })", top)
        page.wait_for_timeout(120)
    assert page.locator("[data-gerak=tunggu]").count() == 0, "ada bagian yang tetap tersembunyi"
    page.close()

    page = browser.new_page(reduced_motion="reduce")
    page.goto(url, wait_until="networkidle")
    assert page.locator("[data-gerak]").count() == 0, "animasi tetap aktif saat gerak dikurangi"
    page.close()


def main():
    shots = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    handler = functools.partial(QuietHandler, directory=ROOT)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    # Browser memutus unduhan saat berpindah halaman; galat jaringan nyata tercatat di `problems`.
    server.handle_error = lambda *args: None
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}{BASE_PATH}/"
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page()
            problems = []
            page.on("console", lambda m: problems.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: problems.append(str(e)))
            check_layout(page, url, shots)
            check_research(page, url)
            check_order(page, url)
            check_draft(page, url)
            check_motion(browser, url)
            assert not problems, problems
            browser.close()
    finally:
        server.shutdown()
    print("lulus")


if __name__ == "__main__":
    main()
