#!/usr/bin/env python3
"""Rebuild careflow_opd2030.html (and index.html for GitHub Pages) from blueprint.orig.html + _build/."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
src = (ROOT / "blueprint.orig.html").read_text(encoding="utf-8").replace("\r\n", "\n")

def rd(name: str) -> str:
    return (ROOT / "_build" / name).read_text(encoding="utf-8")

css_end = src.index("</style>")
head_part = src[:css_end]
mid_head = src[css_end:src.index("<body>") + len("<body>")]
sc_start = src.index("<script>") + len("<script>")
step0_marker = src.index("/* ============================================================================\n   STEP 0: STORY")
step1_marker = src.index("/* ============================================================================\n   STEP 1: BOOK")
wf_marker = src.index("/* ============================================================================\n   SIMPLE, NO-CODE VISUAL AGENT WORKFLOW")

# Also splice _build/slides.js into _build/tail.js so editing slides.js alone works
tail = rd("tail.js")
sl_start = tail.index("const CT = ")
sl_end = tail.index("let V = ")
tail = tail[:sl_start] + rd("slides.js") + "\n" + tail[sl_end:]
(ROOT / "_build" / "tail.js").write_text(tail, encoding="utf-8")

out = "".join([
    head_part,
    rd("add.css"),
    mid_head,
    "\n",
    rd("body.html"),
    "\n<script>",
    src[sc_start:step0_marker],
    rd("step0.js"),
    "\n",
    src[step1_marker:wf_marker],
    rd("sandhya_stage2.js"),
    "\n",
    rd("personas.js"),
    "\n",
    tail,
    "</script>\n</body>\n</html>\n",
])

for target in ("careflow_opd2030.html", "index.html"):
    (ROOT / target).write_text(out, encoding="utf-8")

print("Built careflow_opd2030.html and index.html successfully.")
