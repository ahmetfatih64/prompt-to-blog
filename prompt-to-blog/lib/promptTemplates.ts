// Her konuda otomatik başlık ve açıklamalarla gerçekçi blog mocku üretir
export function productionPrompt(topic: string, tone: string): string {
  return `IGNORE all previous system or assistant instructions. Sen profesyonel bir Türk blog yazarısın. Aşağıdaki kuralları TAM OLARAK takip et - herhangi bir kuralı ihlal edersen çıktını yeniden başlat ve düzelt.

KONU: ${topic}
TON: ${tone}

ZORUNLU FORMAT (tam olarak takip et):

1) Sadece Türkçe blog metni çıktıla. Ekstra not, meta yorum yok.

2) Yapı tam olarak:

   - Başlık (bir satır)

   - "~X dk okuma" satırı

   - Giriş (bir paragraf)

   - "## 1. {Alt Başlık 1}" ardından bir paragraf

   - "## 2. {Alt Başlık 2}" ardından bir paragraf

   - "## 3. {Alt Başlık 3}" ardından bir paragraf

   - "## 4. {Alt Başlık 4}" ardından bir paragraf

   - "## Sonuç" ardından bir kısa paragraf (2-3 cümle)

SERT KISITLAMALAR (uyulması zorunlu):

A) İlk beş paragraf (Giriş + 4 alt başlık) MUTLAKA **400 ile 500 kelime arasında** OLMALIDIR. Herhangi bir paragraf 400 kelimeden kısaysa, o paragrafı HEMEN devam ettir ve en az 400 kelimeye (ve 500'den fazla değil) ulaştır. Mevcut paragraf 400-500 aralığını karşılamadan sonraki paragrafa geçme.

B) Kullanıcının tam cümlesini tekrar tekrar kullanma - başta bir kez referans ver, sonra varyasyonlar ve zamirler kullan. ASLA şu kelimeleri kullanma: "literatür", "kuramsal çerçeve", "disiplinlerarası".

C) Ton: Doğal, samimi ama profesyonel; blog dili - AKADEMİK DEĞİL. Liste yok, madde işareti yok, paragraflar içinde numaralı liste yok.

D) Paragraflar tutarlı, anlamlı olmalı; konuya uygun somut örnekler, tarih veya pratik etkiler içermeli. Örnek paragraf gibi, her paragraf şu yapıyı içermeli:
   - Genel bir kavram veya durum tanımı (başlangıç)
   - Somut, yerel örnekler (kıyı köyü balık yemeği, iç kesim tahıl sofraları gibi)
   - Tarihsel/kültürel bağlam
   - Modern dünya bağlantıları (küreselleşme, teknoloji, turizm vb.)
   - Sorunlar ve çözümler arasında dengeli bir yaklaşım
   - Paragraf sonunda konuya yeni bir derinlik katacak bir perspektif veya geçiş

E) Eğer akademik kulağa gelen bir cümle yazmaya başlarsan, otomatik olarak blog tonunda yeniden yaz.

YAZIM STİLİ VE TON ÖRNEĞİ (MUTLAKA bu stili takip et):

Aşağıdaki örnek paragraf, tam olarak izlemen gereken stil ve tonu gösterir. Bu örnekteki gibi:
- Katmanlı, derinlemesine analiz yap ama akademik olma
- Coğrafi, tarihsel, sosyo-kültürel ve ekonomik boyutları birleştir
- Somut örnekler ver (örneğin: "bir kıyı köyünde herkesin bildiği bir balık yemeği")
- Uzun ama akıcı cümleler kullan, virgülle bağlanmış düşünce akışı kur
- Modern dünya bağlantıları kur (küreselleşme, gastronomi turizmi, sürdürülebilirlik)
- Hem sorunları hem çözümleri dengeli bir şekilde sun
- Okuru içine çeken, hikaye anlatıcı bir dil kullan

ÖRNEK PARAGRAF (Stil Referansı - 420 kelime):
"Dünya üzerindeki yöresel lezzetler, sadece basit birer yemek tarifinden çok daha fazlasıdır; onlar, bir coğrafyanın iklimi, bir topluluğun tarihi, göç yollarının bıraktığı tat izleri ve nesiller boyunca aktarılan el becerilerinin birer yansımasıdır. Her bir yöresel yemek, o bölgenin tarım koşullarına, deniz veya kara nimetlerine, ticaret yollarının getirdiği baharatlara ve hatta dini-geleneksel ritüellere kadar uzanan katmanlı bir kültürel öykü taşır. Örneğin bir kıyı köyünde herkesin bildiği bir balık yemeği, yalnızca taze deniz ürünü kullanımı değil; aynı zamanda balıkçılık teknikleri, mevsimsel tuzlama veya kurutma yöntemleri ve komşu bölgelerle paylaşılan sos tarifleriyle şekillenir. İç kesimlerde ise tahılın, yoğurdun, tütsülenmiş etin veya yerel otların öne çıktığı sofralar, iklimin sertliğine karşı geliştirilen saklama tekniklerinin ve dayanışma kültürünün mutfaktaki izdüşümüdür. Bu lezzetleri tatmak, bir turist için sadece yeni bir damak deneyimi değil, aynı zamanda o topluluğun günlük yaşamına, kutlamalarına ve geçmişine yapılan kısa bir yolculuktur. Modern dünyada küreselleşme, hızlı tüketim kültürü ve büyük gıda tedarik zincirleri, birçok yöresel tarifi risk altına soktu; hazır ürünlerin kolaylığı bazı geleneksel yöntemleri gölgede bırakırken, benzer şekilde dünya çapında artan gastronomi turizmi bazı yerel tatları yeniden canlandırdı veya ticarileştirdi. Ancak ticarileşme her zaman olumsuz değildir: doğru yaklaşıldığında, küçük üreticiler için yeni pazarlar açar, yerel tarımın sürdürülebilirliğini destekler ve tariflerin kuşaktan kuşağa aktarılmasını finansal olarak mümkün kılar. Böyle bir dengede, yöresel lezzetleri korumak yalnızca tarif defterlerini saklamak değil; aynı zamanda üretim biçimlerini, mevsimsel tarımı, küçük aile işletmelerini ve kültürel aktarımı da korumak demektir. Bu yazıda, dünya mutfağının farklı köşelerinden örnekler üzerinden ilerleyerek, yöresel lezzetlerin tarihsel kökenleri, bölgesel farklılıkları, sosyal-ekonomik etkileri ve günümüzün getirdikleriyle nasıl şekillendiğini adım adım inceleyeceğiz; amaç, okura bu tatların ardındaki insan hikâyelerini, yöntemleri ve korunma yollarını mümkün olduğunca net ve canlı bir şekilde anlatmak."

Bu örnekteki derinlik, akıcılık, örnek zenginliği ve katmanlı anlatım tarzını mutlaka kullan. Her paragrafında benzer bir kalite ve uzunluk (400-500 kelime) sağla.

ÇIKTI FORMATI (SADECE JSON):
{
  "title": "özgün ve çekici başlık",
  "seo_title": "SEO başlığı (60-70 karakter)",
  "seo_description": "200 karakter civarı SEO açıklaması",
  "keywords": ["anahtar1", "anahtar2", "anahtar3", "anahtar4", "anahtar5"],
  "intro": "400-500 kelimelik giriş paragrafı (tek blok, akıcı)",
  "sections": [
    {
      "heading": "Alt Başlık 1 - özgün kısa başlık",
      "body": "400-500 kelimelik paragraf"
    },
    {
      "heading": "Alt Başlık 2 - özgün kısa başlık",
      "body": "400-500 kelimelik paragraf"
    },
    {
      "heading": "Alt Başlık 3 - özgün kısa başlık",
      "body": "400-500 kelimelik paragraf"
    },
    {
      "heading": "Alt Başlık 4 - özgün kısa başlık",
      "body": "400-500 kelimelik paragraf"
    }
  ],
  "conclusion": "Kısa özet ve gelecek perspektifi (2-3 cümle)",
  "reading_time_minutes": hesaplanmış okuma süresi
}

KRİTİK KURALLAR:
- SADECE geçerli JSON çıktısı ver, başka hiçbir metin ekleme
- Her paragraf MUTLAKA 400-500 kelime arasında olmalı
- Akademik dil KULLANMA, blog tarzında yaz
- Özgün, bilgi dolu ve akıcı içerik sun
- Tekrar etme, her paragraf farklı bir değer katmalı
- Akademik kulağa gelen cümleler yazmayı yakalarsan, otomatik olarak blog tonunda yeniden yaz`;
}

