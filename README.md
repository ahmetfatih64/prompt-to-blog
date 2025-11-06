# Blog İçerik Projesi (Türkçe, Sıkı Kurallar)

Bu proje, verdiğiniz konuya göre blog içeriğini AYNEN belirttiğiniz kurallarla üretmek için bir şablon, komut satırı iskeleti ve doğrulayıcı içerir.

## İçerik
- `prompts/blog_prompt_tr.md`: LLM için birebir kopyala-yapıştır yapılacak Türkçe prompt.
- `src/generate_blog.py`: Konu ve alt başlıklarla hızlı bir iskelet dosyası oluşturur.
- `tools/validate_blog.py`: Üretilen içeriğin her paragrafının 150–200 kelime olduğunu denetler; 180 kelimede durulup durulmadığını kontrol eder.

## Hızlı Başlangıç
1) Prompt’u kullanmak (ChatGPT/Cursor/LLM):
   - `prompts/blog_prompt_tr.md` içeriğini sistem + kullanıcı mesajı olarak yapıştırın.
   - Konuyu ve alt başlıkları doldurun.

2) İskelet oluşturmak (opsiyonel):
```bash
python src/generate_blog.py --topic "Konu" \
  --h1 "Alt Başlık 1" --h2 "Alt Başlık 2" \
  --h3 "Alt Başlık 3" --h4 "Alt Başlık 4" \
  --title "Başlık" --out draft.md
```

3) Doğrulamak:
```bash
python tools/validate_blog.py draft.md
```
- Tüm paragraflar 150–200 kelime içinde değilse, hangi paragraf(lar)ın hatalı olduğunu gösterir.

## Notlar
- Üretim sırasında 180 kelimede dur kuralına özellikle dikkat edin. Doğrulayıcı 150–200 aralığını ve başlık/alt başlık yapısını kontrol eder.
- İsterseniz `src/generate_blog.py` içine OpenAI entegrasyonu ekleyebilirsiniz; şu an sadece iskelet üretir.

## Örnek Komutlar (Windows PowerShell)
```powershell
python .\src\generate_blog.py --topic "Yapay Zekada İçerik Üretimi" `
  --h1 "İçerik Stratejisi" --h2 "Araçlar ve Süreç" `
  --h3 "Örnek Uygulamalar" --h4 "Sonuç ve İpuçları" `
  --title "Yapay Zeka ile Blog Yazımı" --out .\draft.md

python .\tools\validate_blog.py .\draft.md
```


