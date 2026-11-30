# Station Vesper — The Last Transmission

A Haunted-world entry for the 404 Hackathon (hax.baby).

**The idea.** Station Vesper is a small night radio station that went silent.
A missing URL is the last frequency of a station that went silent — so this
site builds its receiver. The home page is the station itself; any dead link
lands on the 404 page, where the visitor tunes a dial. At exactly **40.4 MHz**
the static clears and the night operator's final broadcast appears, pointing
the way home.

**Palette:** `#12090c` Blackout cabinet, `#f1e6d6` Station
lettering, `#ff5c61` Recording ink, `#9dff7a` Tuning phosphor.

## Stack

Plain HTML, CSS and JavaScript. No build step, no framework, no external
assets — everything is inline in two files, and the only fonts are system
font stacks. Nothing can 404 except the links we mean to break.

## Files

- `index.html` — the station's home page (returns 200). Contains the one
  clearly visible broken link: **"Tonight's Broadcast — Tune In"** →
  `/broadcast/tonight`, a route that does not exist, so the host serves the
  404 page with a real HTTP 404. Every other link on the home page is an
  in-page anchor.
- `404.html` — the custom 404 experience. Shows the missing path in plain
  language, always-visible Home + Back escape, the tuning receiver, the
  "it knows the way back" suggestion, the REC-dot secret, the guestbook,
  and the optional sound (starts silent, visible mute toggle). The Back
  button only uses history when the visitor actually came from this site;
  in a fresh tab with no history it goes home instead.
- `sw.js` — service worker. Caches the real files (home, 404 page,
  favicon) so the 404 still answers when the network is gone. Navigation
  requests always go to the network first, so a missing route still gets
  its real HTTP 404 when online; only a failed network falls back to the
  cached 404 page, served with status 404.
- `story.txt` — the short project story (147 words), as submitted.
- `README.md` — this file.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

Note: a plain static server shows its own generic 404 page for missing
routes, not `404.html`. To preview the true 404 behaviour locally, serve
`404.html` with status 404 for anything that is not a real file, e.g.:

```bash
python3 - <<'EOF'
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
class H(SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        if code == 404:
            body = open("404.html", "rb").read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code, message, explain)
ThreadingHTTPServer(("127.0.0.1", 8000), H).serve_forever()
EOF
```

## Deploy

Publish the folder as-is on GitHub Pages (branch `main`, root). GitHub Pages
serves `404.html` with a real HTTP 404 status for every missing route —
shallow (`/broadcast/tonight`) and nested (`/archive/episodes/1962`).

## Verify (after deploy)

```bash
curl -I https://<user>.github.io/<repo>/                 # expect HTTP 200
curl -I https://<user>.github.io/<repo>/broadcast/tonight  # expect HTTP 404
curl -I https://<user>.github.io/<repo>/archive/episodes/1962  # expect HTTP 404
```

Also open the pages at 360px and 1440px wide, tune the dial to 40.4 MHz
with mouse and with arrow keys, press the REC dot three times, toggle the
sound, and leave a guestbook note. The browser console must stay clean.
Open a broken link in a fresh tab and press Back — it must land on the
home page, not leave the site. Load the home page once, then go offline
and open a broken link — the cached 404 page must still answer.

## The interaction

- **Tuning dial:** a slider (39.5–41.5 MHz, 0.1 steps) plus fine-tune
  buttons. Drag it, or focus it and use the arrow keys. The signal meter
  rises as you approach 40.4; at exactly 40.4 the static clears and the
  fragment of the final broadcast appears.
- **It knows the way back:** the page reads the broken URL and suggests the
  most likely intended route (broadcast / about / archive / contact / home,
  or a generic pointer home).
- **A secret for the curious:** press the blinking REC dot three times to
  reveal the operator's margin note, in morse.
- **Sound, with a mute:** the receiver can hum with soft static, but it
  starts silent and only ever makes sound after you press SOUND: ON. The
  hum quiets when the signal locks.
- **Guestbook of the lost:** leave a note for the next lost visitor. Notes
  are stored only in your own browser (localStorage) and labelled as such.
- **Lost in three languages:** the dead-frequency message in Hindi, Spanish
  and French, for listeners who tuned in from farther away.
- **Works offline:** once visited, the service worker caches the station, so
  the 404 page still answers — with a real 404 status — when the network is
  gone. Online behaviour is untouched: navigation always tries the network
  first.
- **Accessibility:** keyboard-only navigation works, the dial is a native
  range input with a label, the readout is announced via `aria-live`, and
  `prefers-reduced-motion` disables the drift, blinking and static animation.

## AI tools used & asset credits

- **Built with Muse** (Meta's AI assistant). The build — code, copy and
  design — was produced by the assistant for Abhi Yadav during the 24-hour
  sprint (after 29 Nov 2026, 17:17 IST), and verified with a headless
  browser before delivery.
- **All art and copy is original.** No third-party images, audio, fonts or
  libraries are used anywhere in the site. The static hum is generated in
  the browser with the Web Audio API; the "static" is pure CSS.
- The brief's Haunted sample was not copied; Station
  Vesper, the operator Mara, and the final broadcast are invented for this
  entry.
