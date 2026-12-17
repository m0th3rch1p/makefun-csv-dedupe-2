import os
from pathlib import Path

out_dir = Path(os.environ.get("OUTPUT_DIR", "/output"))
out_dir.mkdir(parents=True, exist_ok=True)
entry = Path(__file__).with_name("main.mjs").read_bytes()
(out_dir / "entry.txt").write_bytes(entry)
