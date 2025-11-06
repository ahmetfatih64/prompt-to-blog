import argparse
from datetime import datetime


TEMPLATE = """# {title}

[Giriş - 150-200 kelime]

## {h1}
[150-200 kelime - DURDUR]

## {h2}
[150-200 kelime - DURDUR]

## {h3}
[150-200 kelime - DURDUR]

## {h4}
[150-200 kelime - DURDUR]
"""


def build_title(topic: str, custom_title: str | None) -> str:
    if custom_title:
        return custom_title
    return topic.strip().capitalize()


def main() -> None:
    parser = argparse.ArgumentParser(description="Blog yapısı oluşturucu (Türkçe, sıkı kurallar)")
    parser.add_argument("--topic", required=True, help="Konu başlığı")
    parser.add_argument("--title", required=False, default=None, help="Özel başlık (opsiyonel)")
    parser.add_argument("--h1", required=True, help="Alt Başlık 1")
    parser.add_argument("--h2", required=True, help="Alt Başlık 2")
    parser.add_argument("--h3", required=True, help="Alt Başlık 3")
    parser.add_argument("--h4", required=True, help="Alt Başlık 4")
    parser.add_argument("--out", required=False, default=None, help="Çıkış dosyası (örn. draft.md)")

    args = parser.parse_args()

    title = build_title(args.topic, args.title)
    content = TEMPLATE.format(title=title, h1=args.h1, h2=args.h2, h3=args.h3, h4=args.h4)

    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Yazıldı: {args.out}")
    else:
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        out_path = f"draft_{stamp}.md"
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Yazıldı: {out_path}")


if __name__ == "__main__":
    main()



