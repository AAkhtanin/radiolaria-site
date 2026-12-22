#!/usr/bin/env python3
"""Check the December handoff and preservation of the current site."""
from pathlib import Path
import hashlib
import json
import os
import sys

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "deliverables/one-request-20261201"
MODE = os.environ.get("SITE_MODE", "preview")
DIST = ROOT / ("dist" if MODE == "production" else "dist-preview")
state = json.loads((OUT / "STATE_BEFORE.json").read_text())
handoff = json.loads((OUT / "source-package.json").read_text())
edited = {
    "src/content/pages/home.md", "src/content/pages/understand.md",
    "src/data/navigation.ts", "src/layouts/ReadingLayout.astro",
    "src/lib/content.ts", "src/lib/presentation.mjs", "src/lib/source-links-integration.mjs",
    "src/styles/global.css", "scripts/verify-build.mjs",
    "scripts/verify-source-links.mjs", "scripts/verify-search.mjs",
    "src/lib/origin.mjs", "tests/site-policy.test.mjs",
    "src/content/pages/build.md", "src/content/pages/demonstrations.md",
    "src/content/pages/downloads.md", "src/pages/downloads/artifacts.json.ts",
    "src/components/Header.astro", "src/components/Footer.astro", "src/content/pages/research.md", "src/components/HeroVisualSlot.astro",
    "src/components/PageTools.astro", "src/components/CopyEnhancement.astro", "src/content/pages/about.md", "src/content/pages/read-with-ai.md",
    "src/lib/static-policy.mjs", "src/data/repository-links.json", "src/data/source-link-mappings.json", "src/lib/document-links.mjs",
    "src/lib/source-links.mjs",
    "src/pages/read-with-ai/sources.json.ts", "src/pages/downloads/source-links/index.json.ts",
    "src/pages/read-with-ai/source-map.json.ts",  # Compact serialization for the Evidence source IDs.
    "tests/source-links.test.mjs", "tests/local-review.spec.ts",
    "AGENTS.md", "README.md", "SITE_STATE.md",
    "src/pages/search.astro", "scripts/build-search.mjs",  # M2.24: four explicit Markdown records and the Mathematics filter.
    "src/pages/sitemap.astro", "src/pages/sitemap.xml.ts",  # Atlas discovery.
}

def identity(path):
    if not path.is_file():
        return None
    raw = path.read_bytes()
    return {"bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest()}

failures = []
immutable = []
readers = []
assets = []
for name, expected in state["files"].items():
    # Pin only the revised AI orientation. The archived source registry and all readers remain frozen.
    if name == "src/content/pages/ai-start.md":
        expected = {"bytes": 11959, "sha256": "7f4cb77aa91c14834dd8f070f3ce5c4f73425892f76eefe7fa8d485869c40748"}
    if name in edited or name.startswith(("review/", "dist-preview/")):
        continue
    if name.startswith("dist/"):
        rel = name.removeprefix("dist/")
        if not rel.startswith(("downloads/", "assets/")) or rel.endswith((".html", ".md", ".json")):
            continue
        actual = identity(DIST / rel)
        if rel.startswith("downloads/cases/"):
            readers.append({"id": rel, "before": expected, "after": actual, "changed": expected != actual})
    else:
        actual = identity(ROOT / name)
    immutable.append({"path": name, "before": expected, "after": actual})
    if expected != actual:
        failures.append(f"Preserved file changed: {name}")

for record in handoff["source_map"]["files"]:
    if not record["deploy_as_asset"]:
        continue
    rel = "understand/one-request/" + record["source_name"]
    expected = {key: record[key] for key in ("bytes", "sha256")}
    public = identity(ROOT / "public" / rel)
    emitted = identity(DIST / rel)
    assets.append({"path": rel, "expected": expected, "public": public, "built": emitted})
    if public != expected or emitted != expected:
        failures.append(f"Asset identity mismatch: {rel}")

route = identity(DIST / "understand/one-request/index.html")
standalone = next(record for record in handoff["source_map"]["files"] if record["source_name"] == "index.html")
if not route or route["sha256"] == standalone["sha256"] or (ROOT / "public/understand/one-request/index.html").exists():
    failures.append("Integrated route must be rendered by Astro")

report = {
    "result": "FAIL" if failures else "PASS", "mode": MODE,
    "before": {"kind": "Actual December workspace", "comparison": "RUN"},
    "completion_status": "STATIC_SCOPE_ONLY", "immutable_files": immutable,
    "reader_payloads": readers, "assets": assets, "integrated_route": route,
    "failures": failures,
}
report_path = ROOT / "review" / f"evidence-a2-{MODE}-one-request-preservation.json"
report_path.write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report))
sys.exit(bool(failures))
