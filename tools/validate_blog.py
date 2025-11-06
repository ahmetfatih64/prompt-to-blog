import sys
import re
from pathlib import Path


HEADER_MAIN = re.compile(r"^#\s+.+$")
HEADER_SUB = re.compile(r"^##\s+.+$")


def count_words(text: str) -> int:
    tokens = re.findall(r"\b\w[\w'’\-]*\b", text, flags=re.UNICODE)
    return len(tokens)


def is_empty_line(line: str) -> bool:
    return len(line.strip()) == 0


def validate_paragraphs(lines: list[str]) -> list[str]:
    errors: list[str] = []
    paragraph_lines: list[str] = []
    section = "Giriş"
    para_index = 0

    def flush_paragraph():
        nonlocal paragraph_lines, para_index
        if not paragraph_lines:
            return
        para_index += 1
        paragraph_text = " ".join(s.strip() for s in paragraph_lines).strip()
        # Skip headers mistakenly captured
        if paragraph_text.startswith("# ") or paragraph_text.startswith("## "):
            paragraph_lines = []
            return
        wc = count_words(paragraph_text)
        if wc < 150 or wc > 200:
            errors.append(f"[{section}] paragraf {para_index}: {wc} kelime (150–200 değil)")
        # Check 180-stop hint: accept 175–185 as okay, warn if >185
        if wc > 185:
            errors.append(f"[{section}] paragraf {para_index}: 180 kelimede dur kuralını aşmış olabilir (>{wc})")
        paragraph_lines = []

    for line in lines:
        if HEADER_MAIN.match(line):
            flush_paragraph()
            section = "Giriş"
            continue
        if HEADER_SUB.match(line):
            flush_paragraph()
            section = line.strip().lstrip('#').strip()
            para_index = 0
            continue
        if is_empty_line(line):
            flush_paragraph()
        else:
            paragraph_lines.append(line.rstrip("\n"))

    flush_paragraph()
    return errors


def main() -> None:
    if len(sys.argv) < 2:
        print("Kullanım: python tools/validate_blog.py <dosya.md>")
        sys.exit(2)
    path = Path(sys.argv[1])
    if not path.exists():
        print(f"Bulunamadı: {path}")
        sys.exit(2)
    text = path.read_text(encoding="utf-8")
    lines = text.splitlines()
    errors = validate_paragraphs(lines)
    if errors:
        print("Hatalar:")
        for e in errors:
            print("- ", e)
        sys.exit(1)
    print("Geçti: Tüm paragraflar 150–200 kelime aralığında görünüyor.")


if __name__ == "__main__":
    main()



