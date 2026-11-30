"""Techperp shop website, built with Flask.

Run locally:  python app.py   then open http://127.0.0.1:5000
Deploy:       Vercel finds this file (the `app` object below) automatically.
              See README.md.
"""
import hashlib
import hmac
import json
import os
import time
import urllib.request

from flask import Flask, jsonify, render_template, request

app = Flask(__name__, static_folder="static", template_folder="templates")

# ---- Settings. On Vercel, set these under Settings > Environment Variables. ----
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "techprep1234")
# Upstash Redis (added by Vercel Storage). Either name works.
REDIS_URL = os.environ.get("UPSTASH_REDIS_REST_URL") or os.environ.get("KV_REST_API_URL", "")
REDIS_TOKEN = os.environ.get("UPSTASH_REDIS_REST_TOKEN") or os.environ.get("KV_REST_API_TOKEN", "")

EVENTS_KEY = "tp:ev"
MAX_EVENTS = 20000
ALLOWED_EVENTS = {"view", "prod", "wa", "ad", "enq", "search", "cat", "sec", "review"}


def storage_configured():
    return bool(REDIS_URL and REDIS_TOKEN)


def redis_pipeline(commands):
    """Send a list of Redis commands to Upstash over its REST API. Returns the parsed reply."""
    req = urllib.request.Request(
        REDIS_URL.rstrip("/") + "/pipeline",
        data=json.dumps(commands).encode("utf-8"),
        headers={"Authorization": "Bearer " + REDIS_TOKEN, "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=8) as resp:
        return json.load(resp)


def clip(value, limit):
    return ("" if value is None else str(value))[:limit]


def password_ok(given):
    # Compare SHA-256 digests so the check takes the same time whatever the input.
    def digest(s):
        return hashlib.sha256(str(s).encode("utf-8")).digest()
    return hmac.compare_digest(digest(given), digest(ADMIN_PASSWORD))


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/track")
def track():
    """Receives visitor events from the site and saves them."""
    if not storage_configured():
        return jsonify(error="storage not configured"), 503
    body = request.get_json(force=True, silent=True)
    events = body.get("events") if isinstance(body, dict) else None
    if not isinstance(events, list):
        events = []

    now = int(time.time() * 1000)
    items = []
    for x in events[:50]:
        if not isinstance(x, dict) or x.get("e") not in ALLOWED_EVENTS:
            continue
        try:
            t = min(float(x.get("t") or now), now)
        except (TypeError, ValueError):
            t = now
        items.append(json.dumps({
            "t": int(t),
            "e": x["e"],
            "v": clip(x.get("v"), 200),
            "vid": clip(x.get("vid"), 16),
            "sid": clip(x.get("sid"), 16),
            "d": clip(x.get("d"), 10),
            "r": clip(x.get("r"), 60),
        }))

    if not items:
        return "", 204
    try:
        redis_pipeline([["RPUSH", EVENTS_KEY, *items], ["LTRIM", EVENTS_KEY, -MAX_EVENTS, -1]])
    except Exception:
        return jsonify(error="storage error"), 502
    return "", 204


@app.post("/api/stats")
def stats():
    """Sends all saved events to the admin dashboard, only if the password is right."""
    body = request.get_json(force=True, silent=True)
    if not isinstance(body, dict):
        body = {}
    if not password_ok(body.get("password") or ""):
        return jsonify(error="wrong password"), 401
    if not storage_configured():
        return jsonify(error="storage not configured"), 503
    try:
        reply = redis_pipeline([["LRANGE", EVENTS_KEY, -MAX_EVENTS, -1]])
        raw = reply[0].get("result") or []
    except Exception:
        return jsonify(error="storage error"), 502

    events = []
    for item in raw:
        try:
            events.append(json.loads(item))
        except (TypeError, ValueError):
            pass
    resp = jsonify(events=events)
    resp.headers["Cache-Control"] = "no-store"
    return resp


@app.after_request
def add_headers(resp):
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    # Images and videos rarely change, so let browsers keep them. CSS and JS stay uncached while you edit.
    if request.path.startswith(("/static/img/", "/static/ads/", "/static/vid/")):
        resp.headers["Cache-Control"] = "public, max-age=31536000, immutable"
    return resp


if __name__ == "__main__":
    app.run(
        host=os.environ.get("HOST", "127.0.0.1"),
        port=int(os.environ.get("PORT", "5000")),
        debug=os.environ.get("FLASK_DEBUG") == "1",
    )
