#!/usr/bin/env python3
"""
Máy chủ cục bộ cho ứng dụng Học Tiếng Anh 3 - Global Success (Tập 2).
- Phục vụ web app cho máy tính và iPad qua mạng Wi-Fi (LAN).
- Tự động sao lưu kết quả học tập ra file data/results_backup.json và data/results_backup.csv.
"""

import csv
import http.server
import json
import os
import socket
import socketserver
import sys
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
JSON_BACKUP = DATA_DIR / "results_backup.json"
CSV_BACKUP = DATA_DIR / "results_backup.csv"
DEFAULT_PORT = 8080


def get_lan_ip() -> str:
    ip = "127.0.0.1"
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
    except Exception:
        pass
    return ip


def load_backup_records() -> list:
    if not JSON_BACKUP.exists():
        return []
    try:
        data = json.loads(JSON_BACKUP.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def save_backup_record(rec: dict) -> list:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    records = load_backup_records()
    rec_id = str(rec.get("id", ""))
    if not any(str(r.get("id", "")) == rec_id for r in records):
        records.insert(0, rec)
        JSON_BACKUP.write_text(
            json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        headers = [
            "id", "vnTime", "timestamp", "studentName", "unit", "lesson",
            "activityName", "mode", "score", "maxScore", "percentage",
            "stars", "durationSeconds", "details", "device"
        ]
        with CSV_BACKUP.open("w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=headers, extrasaction="ignore")
            writer.writeheader()
            writer.writerows(records)
    return records


class English3Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def _send_json(self, status: int, payload):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/info":
            lan_ip = get_lan_ip()
            port = self.server.server_address[1]
            self._send_json(200, {
                "ok": True,
                "lanIp": lan_ip,
                "port": port,
                "lanUrl": f"http://{lan_ip}:{port}",
                "backupCount": len(load_backup_records()),
            })
            return
        if path == "/api/results":
            self._send_json(200, {"ok": True, "records": load_backup_records()})
            return
        super().do_GET()

    def do_POST(self):
        path = self.path.split("?")[0]
        if path == "/api/results":
            length = int(self.headers.get("Content-Length", "0"))
            body = self.rfile.read(length).decode("utf-8") if length > 0 else "{}"
            try:
                rec = json.loads(body)
                records = save_backup_record(rec)
                self._send_json(200, {"ok": True, "total": len(records)})
            except Exception as exc:
                self._send_json(400, {"ok": False, "error": str(exc)})
            return
        self._send_json(404, {"ok": False, "error": "Not found"})


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True


def main():
    port = DEFAULT_PORT
    server = None
    for candidate in range(DEFAULT_PORT, DEFAULT_PORT + 10):
        try:
            server = ReusableTCPServer(("0.0.0.0", candidate), English3Handler)
            port = candidate
            break
        except OSError:
            continue

    if server is None:
        raise RuntimeError("Không tìm được cổng trống từ 8080 đến 8089.")

    lan_ip = get_lan_ip()
    local_url = f"http://127.0.0.1:{port}"
    ipad_url = f"http://{lan_ip}:{port}"

    print("=" * 62)
    print("  UNG DUNG HOC TIENG ANH 3 - GLOBAL SUCCESS (TAP 2)")
    print("=" * 62)
    print(f"  Mo tren may tinh : {local_url}")
    print(f"  Mo tren iPad/DT  : {ipad_url}")
    print("  (Dam bao iPad va may tinh dung chung mang Wi-Fi)")
    print("  Nhan Ctrl+C de dung may chu.")
    print("=" * 62)

    if "--no-browser" not in sys.argv:
        try:
            webbrowser.open(local_url)
        except Exception:
            pass

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nDang tat may chu...")
        server.shutdown()


if __name__ == "__main__":
    main()
