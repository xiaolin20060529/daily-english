"""Daily English local service. Run with the bundled Windows Python."""
import argparse
import functools
import io
import json
import os
from pathlib import Path
import sqlite3
import sys
import threading
import urllib.error
import urllib.request
import wave
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = Path(__file__).resolve().parent
DATA = Path(os.environ.get("DAILY_ENGLISH_DATA", Path(os.environ["LOCALAPPDATA"]) / "DailyEnglish"))
DATA.mkdir(parents=True, exist_ok=True)
DB = DATA / "learning.sqlite3"
DEFAULT = {"records": {}, "vocabulary": {}, "custom": []}
with sqlite3.connect(DB) as conn:
    conn.execute("CREATE TABLE IF NOT EXISTS profile (id INTEGER PRIMARY KEY, revision INTEGER, state TEXT)")
    conn.execute("INSERT OR IGNORE INTO profile VALUES (1, 0, ?)", (json.dumps(DEFAULT),))

def settings():
    path = DATA / "ai.json"
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8-sig"))
    return {}

def generate(body):
    cfg = settings()
    if not cfg.get("api_key") or not cfg.get("model"):
        raise ValueError("請先依使用說明設定 AI 金鑰與模型。")
    material = body["material"]
    if not isinstance(material, str) or not 30 <= len(material.strip()) <= 4000:
        raise ValueError("素材需為 30 至 4000 字元。")
    prompt = """Rewrite the supplied material as an original 100-160 word junior high reading exercise.
Return one JSON object with English title, zh (Traditional Chinese title), and rows.
Each of exactly 10 rows has sentence (one English sentence with exactly one ___ blank and ending punctuation),
answer (a distinct single English word), meaning, explanation and zh (sentence translation).
Use Traditional Chinese for meaning, explanation and zh. Each blank must have one unambiguous answer.
Use at least eight core curriculum words. Prefer suitable target and review words supplied.
For each row optionally include morphology with pieces (objects with part,kind,meaning),
combined and examples in Traditional Chinese. Only split real morphemes."""
    data = {"model": cfg["model"], "response_format": {"type": "json_object"},
            "messages": [{"role": "system", "content": prompt},
                         {"role": "user", "content": json.dumps({k: body.get(k) for k in ("material","difficulty","targets","weak")}, ensure_ascii=False)}]}
    req = urllib.request.Request("https://api.openai.com/v1/chat/completions",
        data=json.dumps(data).encode(), headers={"Authorization": "Bearer "+cfg["api_key"], "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=100) as response:
            content = json.load(response)["choices"][0]["message"]["content"]
        return json.loads(content)
    except (ValueError, KeyError, IndexError, OSError):
        raise ValueError("AI 服務未能產生教材，請確認網路、金鑰、模型與額度。") from None

ENGINE = None
voice_lock = threading.Lock()

@functools.lru_cache(maxsize=24)
def synthesize(text, speaker):
    global ENGINE
    with voice_lock:
        import sherpa_onnx as sh
        if ENGINE is None:
            model = sh.OfflineTtsKokoroModelConfig(model="model/model.int8.onnx", voices="model/voices.bin",
                tokens="model/tokens.txt", data_dir="model/espeak-ng-data")
            cfg = sh.OfflineTtsConfig(model=sh.OfflineTtsModelConfig(kokoro=model, num_threads=2, provider="cpu"))
            ENGINE = sh.OfflineTts(cfg)
        audio = ENGINE.generate(text, sid=speaker, speed=0.96)
        import numpy as np
        pcm = (np.clip(audio.samples, -1, 1)*32767).astype("<i2").tobytes()
        if not pcm:
            raise ValueError("語音合成失敗。")
        output = io.BytesIO()
        with wave.open(output, "wb") as w:
            w.setparams((1, 2, audio.sample_rate, 0, "NONE", "not compressed"))
            w.writeframes(pcm)
        return output.getvalue()

class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT / "web"), **kwargs)

    def reply(self, data, code=200, mime="application/json"):
        blob = data if isinstance(data, bytes) else json.dumps(data, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(blob)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(blob)

    def allowed(self):
        return self.headers.get("Host") == self.server.address

    def do_GET(self):
        if not self.allowed():
            return self.reply({}, 403)
        if self.path == "/api/health":
            return self.reply({"app": "DailyEnglishLocal-v1"})
        if self.path == "/api/profile":
            with sqlite3.connect(DB) as c:
                rev, state = c.execute("SELECT revision,state FROM profile WHERE id=1").fetchone()
            return self.reply({"revision": rev, **json.loads(state)})
        if self.path == "/api/settings":
            try:
                cfg = settings()
            except ValueError:
                cfg = {}
            return self.reply({"ai": bool(cfg.get("api_key") and cfg.get("model"))})
        super().do_GET()

    def do_POST(self):
        if not self.allowed() or self.headers.get("Origin") != "http://"+self.server.address:
            return self.reply({}, 403)
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 8000000:
                return self.reply({}, 413)
            body = json.loads(self.rfile.read(size))
            if self.path == "/api/profile":
                state = {k: body[k] for k in DEFAULT}
                if any(not isinstance(state[k], type(v)) for k,v in DEFAULT.items()):
                    raise ValueError("學習資料格式錯誤。")
                with sqlite3.connect(DB) as c:
                    cursor = c.execute("UPDATE profile SET revision=revision+1,state=? WHERE id=1 AND revision=?",
                        (json.dumps(state, ensure_ascii=False), body["revision"]))
                    if not cursor.rowcount:
                        return self.reply({"error":"另一個視窗已更新進度，請重新整理後再試。"}, 409)
                return self.reply({"revision": body["revision"]+1})
            if self.path == "/api/speech":
                text = body["text"]
                sid = body["speaker"]
                if not isinstance(text,str) or not 0 < len(text.strip()) <= 2400 or sid not in (0,1,5):
                    raise ValueError("不支援的發音選項。")
                return self.reply(synthesize(text,sid), mime="audio/wav")
            if self.path == "/api/generate":
                return self.reply(generate(body))
            self.reply({}, 404)
        except (ValueError, KeyError, TypeError) as exc:
            self.reply({"error":str(exc)}, 400)
        except (ConnectionResetError, BrokenPipeError):
            pass
        except Exception as exc:
            print(type(exc).__name__, file=sys.stderr)
            self.reply({"error":"本機服務無法完成操作。"}, 500)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=18761)
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()
    os.chdir(ROOT)
    url = f"http://127.0.0.1:{args.port}"
    try:
        server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    except OSError:
        try:
            with urllib.request.urlopen(url+"/api/health",timeout=2) as r:
                if json.load(r).get("app") != "DailyEnglishLocal-v1":
                    raise ValueError()
        except Exception:
            sys.exit("Port in use. Close the other program or choose another --port.")
        if not args.no_browser:
            webbrowser.open(url)
        return
    server.address = f"127.0.0.1:{args.port}"
    print("Daily English | "+url+"\nClose this window to stop.", flush=True)
    if not args.no_browser:
        webbrowser.open(url)
    server.serve_forever()

if __name__ == "__main__":
    main()
