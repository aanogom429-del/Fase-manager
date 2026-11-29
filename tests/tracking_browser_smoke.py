"""Browser smoke test for the 1.40 RC. Run: python tests/tracking_browser_smoke.py."""
import functools
import json
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()
url = f"http://127.0.0.1:{server.server_port}/index.html"

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for name, viewport in [("desktop", {"width":1280,"height":900}),
                               ("tablet-landscape", {"width":1024,"height":768}),
                               ("mobile-viewport", {"width":390,"height":844})]:
            page = browser.new_page(viewport=viewport)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", lambda msg: errors.append(msg.text) if
                    msg.type == "error" and "FASE MANAGER" in msg.text else None)
            page.goto(url, wait_until="domcontentloaded")
            expect(page.locator("#pitch")).to_be_visible()
            expect(page.locator("#players > g.player")).to_have_count(22)
            # Pitch is first, with collapsed secondary research tools.
            expect(page.locator("#fm-stage")).to_be_visible()
            assert page.locator("#pitch").bounding_box()["y"] < 230
            assert not page.locator("#fm-secondary > details").evaluate_all("(els) => els.some(e => e.open)")
            page.locator("#fm-position").click()
            expect(page.locator("#fm-active")).to_have_text("Juego de posición 0.264")
            page.locator("#fm-circulation").click()
            expect(page.locator("#fm-active")).to_have_text("Juego de posición 0.264")
            page.locator("#fm-reference").click()
            expect(page.locator("#fm-active")).to_have_text("Motor calibrado")
            page.locator("#restart").click()
            page.locator("#fm-secondary > details").filter(has_text="Fase Tracking · laboratorio y datos").locator(":scope > summary").click()
            page.get_by_text("Fase Tracking 1.92", exact=False).first.click()
            page.locator("#ft-return").click()
            page.locator("#ft-enabled").uncheck()
            expect(page.locator("#ft-enabled")).not_to_be_checked()
            expect(page.locator("#ft-hybrid-state")).to_contain_text("Motor original")
            expect(page.locator("#ft-collective")).to_be_disabled()
            page.locator("#ft-unified-exp").click()
            expect(page.locator("#ft-unified-state")).to_contain_text("ensayo activo de ruptura y continuidad")
            page.locator("#ft-unified").click()
            expect(page.locator("#ft-unified-state")).to_contain_text("calibración general")
            expect(page.locator("#ft-enabled")).to_be_checked()
            expect(page.locator("#ft-hybrid-state")).to_contain_text("Prueba libre calibrada")
            expect(page.locator("#ft-state")).to_contain_text("Ventanas")
            expect(page.locator("#ft-attack")).to_be_disabled()
            expect(page.locator("#ft-width")).to_be_disabled()
            expect(page.locator("#ft-policy")).to_be_disabled()
            model = {"schema":"fase-tracking-1.49-neural-v1","model":"no_possession_s42","weights":{
                "feature_mask":[0 if i in (7,12,21) else 1 for i in range(28)],
                "enc.0.weight":[[0]*28 for _ in range(32)],"enc.0.bias":[0]*32,
                "head.0.weight":[[0]*192 for _ in range(64)],"head.0.bias":[0]*64,
                "head.2.weight":[[0]*64 for _ in range(2)],"head.2.bias":[0]*2}}
            page.locator("#ft-neural-file").set_input_files({"name":"fixture.json","mimeType":"application/json","buffer":json.dumps(model).encode()})
            expect(page.locator("#ft-neural-state")).to_contain_text("Modelo 1.23 cargado")
            page.locator("#ft-neural-unload").click()
            expect(page.locator("#ft-neural-state")).to_contain_text("Modelo no cargado")
            page.locator("#speed").select_option("2")
            page.wait_for_function("document.getElementById('clock').textContent !== '00:00'", timeout=15000)
            page.locator("#pause").click()
            paused = page.locator("#clock").inner_text()
            page.wait_for_timeout(400)
            assert page.locator("#clock").inner_text() == paused, "Clock moved while paused"
            page.locator("#pause").click()
            # Recorder uses simulated time, not wall-clock; explicit opt-in and export.
            page.locator("#ft-record-start").click()
            expect(page.locator("#ft-record-status")).to_contain_text("Grabando")
            page.wait_for_function("parseInt(document.getElementById('ft-record-status').textContent.split(':')[1]) >= 3", timeout=15000)
            page.locator("#ft-record-stop").click()
            with page.expect_download() as info:
                page.locator("#ft-record-export").click()
            download = info.value
            data = json.loads(download.path().read_text())
            assert data["schema"] == "fase-manager-tracking-v1" and data["complete"]
            assert data["sampleHz"] == 5 and len(data["frames"]) >= 3
            assert len(data["frames"][0]["players"]) == 22
            assert all(b["tick"] - a["tick"] == 24 for a, b in zip(data["frames"], data["frames"][1:]))
            assert data["context"]["mode"] == "calibrated"
            page.locator("#ft-record-start").click()
            page.locator("#ft-role").click()
            expect(page.locator("#ft-record-export")).to_be_enabled()

            expect(page.locator("#ft-hybrid-state")).to_contain_text("perfiles por puesto")
            for formation in ("4-3-3","4-2-3-1","4-4-2","3-4-3","3-5-2"):
                page.locator("#system-blue").select_option(formation)
                page.locator("#system-red").select_option(formation)
                page.wait_for_timeout(150)
            for case in ("buildup","progression","flank","finish","blocked"):
                page.locator("#jl-case").select_option(case)
                page.locator("#jl-side").select_option("1")
                page.locator("#jx-seed").fill("4701")
                page.locator("#jl-start").click()
                expect(page.locator("#jx-state")).to_contain_text("Secuencias")
                expect(page.locator("#jl-state")).to_contain_text("Situación "+case)
                expect(page.locator("#players > g.player")).to_have_count(22)
            # 0.250 opt-in laboratory: each preset, deterministic setup and rollback.
            page.locator("#ft-lab-start-type").select_option("scenario")
            page.locator("#jl-case").select_option("progression")
            page.locator("#jx-seed").fill("11213")
            for preset, modes in [("position","260, 261, 262, 263, 264"),("position261","260, 261"),("position260","260"),("reference","referencia"),("context","222"),("perception","224, 225"),("support","235"),("block","245"),("pair","219"),("combined","222, 224, 225, 235, 245")]:
                page.locator("#ft-lab-preset").select_option(preset)
                page.locator("#ft-lab-start").click()
                expect(page.locator("#ft-lab-status")).to_contain_text("Modos "+modes+" · semilla 11213 · situación progression")
                expect(page.locator("#players > g.player")).to_have_count(22)
                page.wait_for_timeout(200)
            page.locator("#ft-record-start").click()
            page.wait_for_function("parseInt(document.getElementById('ft-record-status').textContent.split(':')[1]) >= 3", timeout=15000)
            page.locator("#ft-record-stop").click()
            with page.expect_download() as exp:
                page.locator("#ft-record-export").click()
            rec = json.loads(exp.value.path().read_text())
            assert rec["engine"] == "0.264 lab / 1.92"
            assert rec["context"]["modes"] == [222,224,225,235,245] and rec["context"]["seed"] == 11213
            page.locator("#ft-lab-start-type").select_option("free")
            page.locator("#ft-lab-preset").select_option("reference")
            page.locator("#ft-lab-start").click()
            expect(page.locator("#ft-lab-status")).to_contain_text("Modos referencia · semilla 11213 · situación free")
            page.locator("#ft-return").click()
            expect(page.locator("#ft-hybrid-state")).to_contain_text("Motor original")
            page.locator("#ft-enabled").uncheck()
            expect(page.locator("#ft-state")).to_contain_text("Desactivado")
            page.locator("#mode").click()
            page.wait_for_timeout(300)
            assert "ERROR DEL MOTOR" not in page.locator("#status").inner_text()
            assert not errors, errors
            print(f"PASS {name}: SVG, activation, formations, pause, rollback, JS errors")
            page.close()
        browser.close()
finally:
    server.shutdown()
    server.server_close()
