# prompt-to-blog

> Minimal Next.js (pages router, TypeScript) prototipi. Kullanıcı tek cümle konu + ton girer, backend bir metin üretici API'ye istek atar ve tam blog yazısı döner.

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Ortam değişkenlerini tanımlayın:
```bash
# .env.local dosyası oluşturun
touch .env.local  # veya Windows'ta: type nul > .env.local

# .env.local içine aşağıdaki içeriği ekleyin:
```

Ortam değişkenleri (.env.local):
```
# Gemini API Anahtarı (Google AI Studio'dan alın: https://aistudio.google.com/app/apikey)
GEMINI_API_KEY=your_api_key_here

# Gemini API sağlayıcısı (default: google)
GEMINI_PROVIDER=google

# Mock modu (geliştirme için)
# 1: Harici API çağrısı yapmadan mock veri döndür
# 0 veya tanımlı değil: Gerçek API çağrısı yap
USE_MOCK=1
```

**Not**: Başlangıç için `USE_MOCK=1` ile geliştirme sunucusunu başlatabilirsiniz. Gerçek AI modeli kullanmak istediğinizde `USE_MOCK` değişkenini kaldırın ve `GEMINI_API_KEY` tanımlayın.

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcıda açın: `http://localhost:3000`

### Bağlantı sorunları için alternatif başlatma
`localhost` ile bağlantıda sorun yaşıyorsanız ya da 3000 portu doluysa:

```bash
npm run dev:alt
# Ardından: http://127.0.0.1:3002
```

## API

- Endpoint: `POST /api/generate`
- Gövde:
```json
{
  "topic": "Tek cümle konu",
  "tone": "akademik | samimi | hikâye"
}
```
- Yanıt şeması:
```json
{
  "title": "...",
  "seo_title": "...",
  "seo_description": "...",
  "keywords": ["..."],
  "intro": "...",
  "sections": [
    { "heading": "...", "body": "..." },
    { "heading": "...", "body": "..." },
    { "heading": "...", "body": "..." }
  ],
  "reading_time_minutes": 3
}
```

## cURL Örneği
```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"topic":"Yapay zekânın eğitime etkisi","tone":"akademik"}'
```

## Notlar

- API anahtarınızı koda gömmeyin. `.env.local` içinde `GEMINI_API_KEY` olarak saklayın.
- Dış servisler ücretlendirme uygulayabilir; kullanım ve kotaları kontrol edin. MOCK (USE_MOCK=1) ile yerel demo ücretsizdir.
- Bu proje prototiptir; üretim için ek güvenlik, rate limit ve logging gerekebilir.
