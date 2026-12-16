#!/usr/bin/env python3
"""
Privacy Auditor — Local Static + Live Crawl Server (Zero External Dependencies)

Serves the Privacy Auditor web app on http://localhost:8080 AND exposes local
endpoints so the "Actualiser l'audit (Crawl)" button in the UI can trigger
real Chrome CDP crawls after the user confirms the security popup.

Usage:
  python3 server.py
  python3 server.py --port 8080
"""

import argparse
import datetime
import json
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT_DIR / "scripts"))

import double_check  # noqa: E402

CRAWL_LOCK = threading.Lock()
CRAWL_STATE = {
    "running": False,
    "law": None,
    "completed": 0,
    "total": 0,
    "currentBrand": None,
    "logs": [],
    "results": [],
    "error": None,
    "startedAt": None,
    "finishedAt": None,
}


def start_crawl_job(law: str, brand_ids: list[str] | None, headed: bool, wait_sec: float):
    def worker():
        try:
            def on_progress(p):
                with CRAWL_LOCK:
                    CRAWL_STATE["completed"] = p.get("index", CRAWL_STATE["completed"])
                    CRAWL_STATE["total"] = p.get("total", CRAWL_STATE["total"])
                    CRAWL_STATE["currentBrand"] = p.get("brand")
                    if p.get("msg"):
                        CRAWL_STATE["logs"].append(p["msg"])

            res = double_check.run_crawl(
                law=law,
                brand_filter=brand_ids,
                headed=headed,
                wait_sec=wait_sec,
                progress_cb=on_progress,
            )
            with CRAWL_LOCK:
                CRAWL_STATE["results"] = res.get("results", [])
                CRAWL_STATE["completed"] = res.get("total", CRAWL_STATE["completed"])
                CRAWL_STATE["total"] = res.get("total", CRAWL_STATE["total"])
                CRAWL_STATE["logs"].append(f"Crawl terminé ({res.get('total', 0)} site(s) analysé(s)).")
        except Exception as exc:
            with CRAWL_LOCK:
                CRAWL_STATE["error"] = str(exc)
                CRAWL_STATE["logs"].append(f"Erreur critique : {exc}")
        finally:
            with CRAWL_LOCK:
                CRAWL_STATE["running"] = False
                CRAWL_STATE["currentBrand"] = None
                CRAWL_STATE["finishedAt"] = datetime.datetime.now(datetime.timezone.utc).isoformat()

    t = threading.Thread(target=worker, daemon=True)
    t.start()


class PrivacyAuditorHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        # Prevent stale caching for captures and verified audit data
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def _send_json(self, code: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            chrome_ok = True
            try:
                double_check.find_chrome()
            except Exception:
                chrome_ok = False
            self._send_json(200, {"ok": True, "mode": "local-crawler", "chrome": chrome_ok})
            return

        if parsed.path == "/api/crawl/status":
            with CRAWL_LOCK:
                self._send_json(200, dict(CRAWL_STATE))
            return

        if parsed.path == "/api/verified":
            data = double_check.load_existing_verified()
            self._send_json(200, data)
            return

        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/crawl":
            self._send_json(404, {"error": "Not found"})
            return

        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length).decode("utf-8") if length > 0 else "{}"
        try:
            body = json.loads(raw)
        except Exception:
            self._send_json(400, {"error": "Invalid JSON body"})
            return

        if not body.get("confirmed"):
            self._send_json(400, {"error": "Confirmation de sécurité requise avant de lancer le crawl."})
            return

        law = str(body.get("law", "GDPR")).upper()
        if law not in {"GDPR", "CPRA", "APPI", "PIPA", "LGPD", "PIPL"}:
            self._send_json(400, {"error": f"Législation invalide : {law}"})
            return

        brands_param = body.get("brands")
        brand_ids = None if (not brands_param or brands_param == "ALL") else [str(x) for x in brands_param]
        headed = bool(body.get("headed", True))
        wait_sec = max(3.0, min(15.0, float(body.get("waitSec", 6.0))))

        with CRAWL_LOCK:
            if CRAWL_STATE["running"]:
                self._send_json(409, {"error": "Un crawl est déjà en cours."})
                return
            CRAWL_STATE.update({
                "running": True,
                "law": law,
                "completed": 0,
                "total": len(brand_ids) if brand_ids else 0,
                "currentBrand": "Initialisation Chrome…",
                "logs": [f"Démarrage du crawl {law} (mode {'fenêtre visible' if headed else 'headless'})…"],
                "results": [],
                "error": None,
                "startedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                "finishedAt": None,
            })

        start_crawl_job(law, brand_ids, headed, wait_sec)
        self._send_json(202, {"started": True, "law": law})

    def log_message(self, format, *args):
        # Keep stdout clean
        pass


def main():
    parser = argparse.ArgumentParser(description="Privacy Auditor Local Server")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--host", default="127.0.0.1")
    args = parser.parse_args()

    server = ThreadingHTTPServer((args.host, args.port), PrivacyAuditorHandler)
    print(f"Privacy Auditor live server running on http://localhost:{args.port} (API /api/crawl enabled)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server.")
        server.shutdown()


if __name__ == "__main__":
    main()
