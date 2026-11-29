"""Runs every tests/*.py check and prints one line per file. Serve the tool first: python -m http.server 8765"""
import subprocess
import sys
from pathlib import Path

here = Path(__file__).parent
failed = []
for f in sorted(here.glob("[a-z]*_*.py")):
    if f.name.startswith("_") or f.name == "run_all.py":
        continue
    r = subprocess.run([sys.executable, str(f)], capture_output=True, text=True, encoding="utf-8", env={**__import__("os").environ, "PYTHONIOENCODING": "utf-8"})
    out = r.stdout + r.stderr
    bad = [l for l in out.splitlines() if l.startswith("FAIL") or "Traceback" in l]
    print(f"{f.name:28} {'OK' if r.returncode == 0 and not bad else 'FAIL'}  ({out.count('PASS ')} checks)", flush=True)
    if bad or r.returncode:
        failed.append(f.name)
        print("    " + "\n    ".join(bad[:3] or out.splitlines()[-3:]), flush=True)
print("ALL OK" if not failed else "FAILED: " + ", ".join(failed))
sys.exit(1 if failed else 0)
