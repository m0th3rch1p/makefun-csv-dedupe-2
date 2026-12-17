"""Write the exact text of main.mjs to $OUTPUT_DIR/entry.txt (default /output)."""
import os
import sys
from pathlib import Path

out_dir = Path(os.environ.get("OUTPUT_DIR", "/output"))
out_dir.mkdir(parents=True, exist_ok=True)
entry = Path(__file__).resolve().with_name("main.mjs").read_bytes()
(out_dir / "entry.txt").write_bytes(entry)
sys.exit(0)
