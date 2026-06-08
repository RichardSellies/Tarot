#!/usr/bin/env python3
"""
Thoth Tarot Card Content Injector
===================================
Usage:
    python3 scripts/inject-card.py <card-id> <html-file> [images-zip]

Examples:
    python3 scripts/inject-card.py two-of-wands two-of-wands.html two-of-wands_files.zip
    python3 scripts/inject-card.py the-fool the-fool.html the-fool_files.zip

The script will:
  1. Parse the saved HTML file and extract article content
  2. Copy content images into img/<card-id>/
  3. Append the content block to js/data.js
"""

import sys
import os
import re
import shutil
import zipfile
import textwrap
from pathlib import Path
from bs4 import BeautifulSoup, Tag, NavigableString

# ── Config ────────────────────────────────────────────────────────────────────

PROJECT_ROOT = Path(__file__).parent.parent
DATA_JS      = PROJECT_ROOT / "js" / "data.js"

# Images to always exclude regardless of card
EXCLUDE_IMAGES = {
    "linespacer3.png",
}
EXCLUDE_PATTERNS = [
    r"thespiritualhierarchy",
    r"awakeningspirituality",
    r"awakening.*logo",
    r"esoteric.*logo",
]

# H2 text that signals end of article content
STOP_HEADINGS = {
    "meditation websites",
    "related posts",
    "leave a reply",
    "comments",
    "tags",
}

# Inline tags to keep (stripped of attrs)
INLINE_KEEP = {"strong", "em", "b", "i", "a", "span", "code", "mark"}

# Block tags to keep (stripped of attrs)
BLOCK_KEEP = {"h2", "h3", "h4", "h5", "p", "ul", "ol", "li", "blockquote", "hr", "img"}

# Tags whose content we unwrap (keep children, discard the wrapper tag)
UNWRAP_TAGS = {"div", "article", "section", "figure", "figcaption",
               "header", "footer", "aside", "nav", "main"}

IMG_STYLE = "max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"

# ── Helpers ───────────────────────────────────────────────────────────────────

def should_exclude_image(src: str) -> bool:
    fname = os.path.basename(src).lower()
    if fname in EXCLUDE_IMAGES:
        return True
    for pat in EXCLUDE_PATTERNS:
        if re.search(pat, fname, re.I):
            return True
    return False


def card_id_to_const(card_id: str) -> str:
    """ace-of-wands -> ACE_OF_WANDS_CONTENT"""
    return card_id.upper().replace("-", "_") + "_CONTENT"


def normalise_text(text: str) -> str:
    """Collapse whitespace runs."""
    return re.sub(r"\s+", " ", text).strip()


def heading_text(tag) -> str:
    return normalise_text(tag.get_text()).lower()


def is_stop_heading(tag) -> bool:
    if tag.name not in ("h1", "h2", "h3"):
        return False
    txt = heading_text(tag)
    return any(stop in txt for stop in STOP_HEADINGS)


def strip_attrs(tag, keep_href=True):
    """Remove all attributes from a tag, optionally keeping href on <a>."""
    allowed = {}
    if keep_href and tag.name == "a" and tag.get("href"):
        allowed["href"] = tag["href"]
    tag.attrs = allowed


# ── Image collection ──────────────────────────────────────────────────────────

def collect_images(soup, files_dir: Path, img_dest: Path, card_id: str) -> dict:
    """
    Find all <img> tags in soup whose src points into files_dir.
    Copy them to img_dest, return {original_src: new_relative_path}.
    """
    mapping = {}
    seen_filenames = set()

    for img in soup.find_all("img"):
        src = img.get("src", "")
        if not src:
            continue

        # Resolve to a local filename
        src_name = os.path.basename(src.split("?")[0])

        if should_exclude_image(src_name):
            continue

        # Try to find the file in the extracted _files dir
        candidate = files_dir / src_name if files_dir else None
        if candidate and candidate.exists() and src_name not in seen_filenames:
            seen_filenames.add(src_name)
            img_dest.mkdir(parents=True, exist_ok=True)
            shutil.copy2(candidate, img_dest / src_name)

        new_path = f"img/{card_id}/{src_name}"
        mapping[src] = new_path

    return mapping


# ── Content extraction ────────────────────────────────────────────────────────

def extract_content(soup, card_id: str, img_mapping: dict) -> str:
    """
    Find .entry-content, walk it, apply all rules, return clean HTML string.
    """
    entry = soup.find(class_="entry-content")
    if not entry:
        raise ValueError("Could not find .entry-content in this HTML file.")

    lines = []
    seen_img_srcs = set()

    def process_node(node, depth=0):
        if isinstance(node, NavigableString):
            return

        tag = node
        name = tag.name

        # Hard-stop tags
        if name in ("script", "style", "nav", "aside", "svg", "iframe",
                    "noscript", "form"):
            return

        # Stop at certain h2 headings
        if is_stop_heading(tag):
            raise StopIteration

        # Skip tags with these classes (WordPress boilerplate)
        classes = tag.get("class") or []
        class_str = " ".join(classes).lower()
        if any(x in class_str for x in ("tags", "extra-hatom", "sharedaddy",
                                         "post-navigation", "wpcf7",
                                         "wp-caption")):
            return

        # Images
        if name == "img":
            src = tag.get("src", "")
            src_name = os.path.basename(src.split("?")[0])
            if should_exclude_image(src_name):
                return
            new_src = img_mapping.get(src, f"img/{card_id}/{src_name}")
            if new_src in seen_img_srcs:
                return
            seen_img_srcs.add(new_src)
            alt = tag.get("alt", "")
            lines.append(f'<img src="{new_src}" alt="{alt}" style="{IMG_STYLE}">')
            return

        # h1: skip entirely (already in card header)
        if name == "h1":
            return

        # h2 subtitle "(Pure Potential…)" pattern — skip
        if name == "h2":
            txt = normalise_text(tag.get_text())
            if txt.startswith("(") and txt.endswith(")"):
                return
            # Also skip if it's purely an image wrapper
            if tag.find("img") and not tag.get_text(strip=True):
                # It's just an image link — process children
                for child in tag.children:
                    process_node(child, depth + 1)
                return

        # Block elements we want to keep
        if name in BLOCK_KEEP:
            inner = serialise_inner(tag, card_id, img_mapping, seen_img_srcs)
            if inner.strip():
                lines.append(f"<{name}>{inner}</{name}>")
            return

        # <a> tags: unwrap if only wrapping an image, otherwise keep
        if name == "a":
            only_img = all(
                (isinstance(c, NavigableString) and not c.strip()) or c.name == "img"
                for c in tag.children
            )
            if only_img:
                for child in tag.children:
                    process_node(child, depth + 1)
            else:
                inner = serialise_inner(tag, card_id, img_mapping, seen_img_srcs)
                if inner.strip():
                    lines.append(f"<a>{inner}</a>")
            return

        # Inline elements — handle as blocks only if they appear as top-level
        if name in INLINE_KEEP:
            inner = serialise_inner(tag, card_id, img_mapping, seen_img_srcs)
            if inner.strip():
                lines.append(f"<{name}>{inner}</{name}>")
            return

        # Unwrap divs, articles, sections, etc.
        if name in UNWRAP_TAGS:
            for child in tag.children:
                process_node(child, depth + 1)
            return

        # Everything else: recurse into children
        for child in tag.children:
            process_node(child, depth + 1)

    def serialise_inner(tag, card_id, img_mapping, seen_img_srcs) -> str:
        """Serialise children of a kept block tag into a clean HTML string."""
        parts = []
        for child in tag.children:
            if isinstance(child, NavigableString):
                parts.append(str(child))
            elif child.name == "img":
                src = child.get("src", "")
                src_name = os.path.basename(src.split("?")[0])
                if should_exclude_image(src_name):
                    continue
                new_src = img_mapping.get(src, f"img/{card_id}/{src_name}")
                if new_src in seen_img_srcs:
                    continue
                seen_img_srcs.add(new_src)
                alt = child.get("alt", "")
                parts.append(f'<img src="{new_src}" alt="{alt}" style="{IMG_STYLE}">')
            elif child.name == "a":
                # Unwrap <a> tags that only wrap an image (WordPress attachment links)
                only_img = all(
                    (isinstance(c, NavigableString) and not c.strip()) or c.name == "img"
                    for c in child.children
                )
                if only_img:
                    parts.append(serialise_inner(child, card_id, img_mapping, seen_img_srcs))
                else:
                    strip_attrs(child, keep_href=True)
                    inner2 = serialise_inner(child, card_id, img_mapping, seen_img_srcs)
                    if inner2.strip():
                        parts.append(f"<a>{inner2}</a>")
            elif child.name == "span":
                # Unwrap <span> tags inside block elements (used for WordPress styling)
                inner2 = serialise_inner(child, card_id, img_mapping, seen_img_srcs)
                parts.append(inner2)
            elif child.name in INLINE_KEEP:
                strip_attrs(child)
                inner2 = serialise_inner(child, card_id, img_mapping, seen_img_srcs)
                parts.append(f"<{child.name}>{inner2}</{child.name}>")
            elif child.name in BLOCK_KEEP:
                # Nested block — recurse fully
                inner2 = serialise_inner(child, card_id, img_mapping, seen_img_srcs)
                if inner2.strip():
                    parts.append(f"<{child.name}>{inner2}</{child.name}>")
            elif child.name in UNWRAP_TAGS or child.name not in (None,):
                parts.append(serialise_inner(child, card_id, img_mapping, seen_img_srcs))
        result = "".join(parts)
        # Collapse &nbsp; runs
        result = re.sub(r"(\s*&nbsp;\s*)+", " ", result)
        return result

    try:
        for child in entry.children:
            process_node(child)
    except StopIteration:
        pass

    # Post-process: remove consecutive blank lines, collapse spacing
    html = "\n".join(line for line in lines if line.strip())

    # Remove data-* attributes that slipped through
    html = re.sub(r'\s+data-[a-zA-Z\-]+="[^"]*"', "", html)
    html = re.sub(r"\s+data-[a-zA-Z\-]+'[^']*'", "", html)

    return html


# ── data.js updater ───────────────────────────────────────────────────────────

def update_data_js(card_id: str, content_html: str):
    const_name = card_id_to_const(card_id)
    data = DATA_JS.read_text(encoding="utf-8")

    # Check if already injected
    if const_name in data:
        print(f"⚠️  {const_name} already exists in data.js — overwriting.")
        # Remove old const + injection line
        pattern = rf"// ─+ {re.escape(const_name)}.*?(?=\n// ─|\nconst |\nCARDS\.find|\Z)"
        data = re.sub(pattern, "", data, flags=re.S)
        # Remove old injection line
        inj_line = f"CARDS.find(c => c.id === '{card_id}').content = {const_name};"
        data = data.replace(inj_line, "")

    # Escape backticks and ${} in content
    escaped = content_html.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")

    block = textwrap.dedent(f"""
        // ─── {const_name} {"─" * max(0, 60 - len(const_name))}

        const {const_name} = `
        {escaped}
        `;

        CARDS.find(c => c.id === '{card_id}').content = {const_name};
    """).strip()

    DATA_JS.write_text(data.rstrip() + "\n\n" + block + "\n", encoding="utf-8")
    print(f"✅  data.js updated — {const_name} injected.")


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)

    card_id  = sys.argv[1].lower().strip()
    html_path = Path(sys.argv[2])
    zip_path  = Path(sys.argv[3]) if len(sys.argv) >= 4 else None

    if not html_path.exists():
        print(f"❌  HTML file not found: {html_path}")
        sys.exit(1)

    print(f"Processing card: {card_id}")

    # ── 1. Extract images from zip ────────────────────────────────────────────
    files_dir = None
    if zip_path and zip_path.exists():
        extract_dir = PROJECT_ROOT / "tmp_extract"
        extract_dir.mkdir(exist_ok=True)
        with zipfile.ZipFile(zip_path, "r") as zf:
            zf.extractall(extract_dir)
        # The zip usually extracts into a subfolder named after the html file
        # Try to find the right subfolder
        subdirs = [d for d in extract_dir.iterdir() if d.is_dir()]
        if subdirs:
            files_dir = subdirs[0]
        else:
            files_dir = extract_dir
        print(f"  Images extracted to: {files_dir}")
    elif zip_path:
        print(f"⚠️  Zip not found: {zip_path} — skipping image extraction.")

    # ── 2. Parse HTML ─────────────────────────────────────────────────────────
    html_text = html_path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(html_text, "lxml")
    print("  HTML parsed.")

    # ── 3. Collect + copy images ──────────────────────────────────────────────
    img_dest = PROJECT_ROOT / "img" / card_id
    img_mapping = collect_images(soup, files_dir, img_dest, card_id)
    copied = len(list((img_dest).glob("*"))) if img_dest.exists() else 0
    if img_mapping:
        print(f"  Images: {len(img_mapping)} referenced, {copied} copied to img/{card_id}/")
    else:
        print("  No images to copy.")

    # ── 4. Extract content ────────────────────────────────────────────────────
    content_html = extract_content(soup, card_id, img_mapping)
    print(f"  Content extracted: {len(content_html)} characters.")

    # ── 5. Update data.js ─────────────────────────────────────────────────────
    update_data_js(card_id, content_html)

    # ── 6. Cleanup ────────────────────────────────────────────────────────────
    if files_dir:
        shutil.rmtree(PROJECT_ROOT / "tmp_extract", ignore_errors=True)

    print(f"\n✅  Done! Card '{card_id}' is ready.")
    print(f"   Open index.html and navigate to the card to verify.")


if __name__ == "__main__":
    main()
