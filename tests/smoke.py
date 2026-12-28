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
PAGES = ("layanan/pengetikan-makalah-laporan/", "layanan/pendampingan-paper/", "contoh/undangan/")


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


def check_pages(page, url):
    for path in PAGES:
        page.goto(url + path, wait_until="networkidle")
        assert page.locator("h1").count() == 1, f"{path} harus punya satu h1"
        for width in WIDTHS:
            page.set_viewport_size({"width": width, "height": 900})
            overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
            assert overflow <= 0, f"{path} melebar {overflow}px pada {width}px"


def check_links(page, url):
    """Setiap tautan internal harus membuka halaman yang ada, dan hash-nya harus punya tujuan."""
    queue, seen = [url], set()
    while queue:
        current = queue.pop()
        response = page.goto(current, wait_until="load")
        assert response.ok, f"{current} mengembalikan {response.status}"
        for href in page.locator("a[href]").evaluate_all("els => els.map((el) => el.href)"):
            target, _, fragment = href.partition("#")
            if not target.startswith(url) or href in seen:
                continue
            seen.add(href)
            target = target.partition("?")[0]
            if fragment:
                body = page.request.get(target).text()
                assert f'id="{fragment}"' in body, f"{href} tidak punya tujuan"
            elif target not in queue:
                queue.append(target)


def check_menu(page, url):
    page.set_viewport_size({"width": 375, "height": 800})
    page.goto(url, wait_until="networkidle")
    menu = page.get_by_role("navigation", name="Navigasi ponsel")
    page.locator(".menu summary").click()
    menu.wait_for(state="visible")
    page.keyboard.press("Escape")
    menu.wait_for(state="hidden")
    page.locator(".menu summary").click()
    menu.get_by_role("link", name="Tanya jawab").click()
    menu.wait_for(state="hidden")
    assert page.evaluate("location.hash") == "#tanya"


def check_order_link(page, url):
    page.goto(f"{url}layanan/website/", wait_until="networkidle")
    page.get_by_role("link", name="Pesan layanan ini").click()
    page.wait_for_url("**/rixx/#nota")
    website = page.locator("input[value=website]")
    assert website.is_checked(), "tautan layanan tidak mencentang nota"
    page.get_by_label("Jenis").select_option("Toko online")
    page.fill("#kebutuhan", "Toko kue")
    page.evaluate("navigator.clipboard.writeText = async (t) => { window.copied = t }")
    page.get_by_role("button", name="Salin pesan").click()
    assert "- Website (jenis: Toko online)" in page.evaluate("window.copied")

    website.uncheck()
    page.reload(wait_until="networkidle")
    assert not website.is_checked(), "layanan yang dihapus tercentang lagi"
    page.get_by_role("button", name="Kosongkan nota").click()
    page.reload(wait_until="networkidle")
    assert page.input_value("#kebutuhan") == ""


def check_invitation(page, url):
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(f"{url}contoh/undangan/?nama1=Ayu&nama2=%3Cb%3EBudi&tanggal=2099-02-14&untuk=Pak%20Ali", wait_until="networkidle")
    assert page.get_by_text("Pak Ali", exact=True).is_visible()
    page.get_by_role("button", name="Buka undangan").click()
    title = page.locator("h1")
    assert title.inner_text().split() == ["Ayu", "&", "<b>Budi"]
    assert "14 Februari 2099" in page.locator("main").inner_text()
    page.get_by_role("timer").wait_for()

    with page.expect_download() as download:
        page.get_by_role("button", name="Simpan ke kalender").click()
    assert "DTSTART:20990214T000000Z" in Path(download.value.path()).read_text()

    page.evaluate("window.open = (u) => { window.opened = u; return null; }")
    page.get_by_label("Belum bisa hadir").check()
    page.get_by_role("button", name="Kirim lewat WhatsApp").click()
    text = parse_qs(urlparse(page.evaluate("window.opened")).query)["text"][0]
    assert text == "Saya Pak Ali belum bisa hadir di pernikahan Ayu & <b>Budi."

    page.locator("aside summary").click()
    page.get_by_label("Mempelai pria").fill("Sari")
    assert title.inner_text().startswith("Sari")
    page.get_by_label("Laut Losari").check()
    assert page.locator("[data-warna=laut] h1").count() == 1

    music = page.get_by_role("button", name="Musik")
    assert music.get_attribute("aria-pressed") == "true", "musik tidak mulai saat undangan dibuka"
    music.click()
    assert music.get_attribute("aria-pressed") == "false"
    page.get_by_role("button", name="Jeda gerak").click()
    states = page.evaluate("document.querySelector('main').getAnimations({ subtree: true }).map((a) => a.playState)")
    assert "running" not in states, "gerak tetap berjalan setelah dijeda"


def check_invitation_scene(page, url):
    """Tanggal acara tidak boleh tertimpa kapal, termasuk di layar pendek dan ponsel miring."""
    for width, height in ((320, 568), (375, 800), (844, 390), (1200, 630), (1366, 650), (1920, 1080)):
        page.set_viewport_size({"width": width, "height": height})
        page.goto(f"{url}contoh/undangan/", wait_until="networkidle")
        page.get_by_role("button", name="Buka undangan").click()
        page.evaluate("document.querySelector('main').getAnimations({ subtree: true }).forEach((a) => { a.cancel() })")
        date = page.locator("main h1 + p").bounding_box()
        boat = page.locator("main section").first.locator("svg").first.bounding_box()
        assert date["y"] + date["height"] <= boat["y"], f"tanggal tertimpa kapal pada {width}x{height}"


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
            check_menu(page, url)
            check_order_link(page, url)
            check_invitation(page, url)
            check_invitation_scene(page, url)
            check_pages(page, url)
            check_links(page, url)
            assert not problems, problems
            browser.close()
    finally:
        server.shutdown()
    print("lulus")


if __name__ == "__main__":
    main()
