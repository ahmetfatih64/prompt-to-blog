// Dashboard sayfası - konu/ton girişi, üretim ve önizleme arayüzü
import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import Preview from '../components/Preview';
import type { BlogResponse } from '../components/Preview';
import { downloadFile, htmlToMarkdown } from '../utils/export';
import { isAuthenticated, getUser, logout } from '../lib/auth';

type Tone = 'akademik' | 'samimi' | 'hikâye';

function DashboardPage() {
  const router = useRouter();
  const [topic, setTopic] = useState<string>('');
  const [tone, setTone] = useState<Tone>('akademik');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<BlogResponse | null>(null);
  const [paragraph, setParagraph] = useState<string>('');
  const [paraLoading, setParaLoading] = useState<boolean>(false);
  const [paraError, setParaError] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [scrollGradient, setScrollGradient] = useState<string>('linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)');
  const [user, setUser] = useState<any>(null);

  // Auth kontrolü ve user bilgisini client-side'da al
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
    } else {
      setUser(getUser());
    }
  }, [router]);

  // Scroll durumunu izle ve gradient rengini güncelle
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
      
      // Sayfa yüksekliğini ve scroll pozisyonunu al
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPosition = window.scrollY;
      const scrollPercentage = scrollHeight > 0 ? scrollPosition / scrollHeight : 0;
      
      // Sayfanın gradient renkleri (daha dar aralık)
      const colors = [
        { pos: 0, color: '#7c3aed' },      // Mor (üst)
        { pos: 0.33, color: '#8b5cf6' },   // Orta mor
        { pos: 0.66, color: '#a78bfa' },   // Açık mor
        { pos: 1, color: '#c4b5fd' }       // Çok açık mor (alt)
      ];
      
      // Scroll pozisyonuna göre renk interpolasyonu
      let startColor = colors[0];
      let endColor = colors[0];
      
      for (let i = 0; i < colors.length - 1; i++) {
        if (scrollPercentage >= colors[i].pos && scrollPercentage <= colors[i + 1].pos) {
          startColor = colors[i];
          endColor = colors[i + 1];
          break;
        }
      }
      
      // Son renge ulaşıldıysa
      if (scrollPercentage >= colors[colors.length - 1].pos) {
        startColor = colors[colors.length - 2];
        endColor = colors[colors.length - 1];
      }
      
      // İki renk arasında geçiş
      const localPercentage = (scrollPercentage - startColor.pos) / (endColor.pos - startColor.pos);
      const currentColor = interpolateColor(startColor.color, endColor.color, localPercentage);
      
      // Gradient'i güncelle
      setScrollGradient(`linear-gradient(135deg, ${currentColor} 0%, ${shadeColor(currentColor, -20)} 100%)`);
    };
    
    // Renk interpolasyon fonksiyonu
    const interpolateColor = (color1: string, color2: string, factor: number) => {
      const c1 = hexToRgb(color1);
      const c2 = hexToRgb(color2);
      const r = Math.round(c1.r + factor * (c2.r - c1.r));
      const g = Math.round(c1.g + factor * (c2.g - c1.g));
      const b = Math.round(c1.b + factor * (c2.b - c1.b));
      return rgbToHex(r, g, b);
    };
    
    // Hex to RGB
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 0, g: 0, b: 0 };
    };
    
    // RGB to Hex
    const rgbToHex = (r: number, g: number, b: number) => {
      return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    };
    
    // Rengi koyulaştır/açıklaştır
    const shadeColor = (color: string, percent: number) => {
      const rgb = hexToRgb(color);
      const r = Math.max(0, Math.min(255, rgb.r + percent));
      const g = Math.max(0, Math.min(255, rgb.g + percent));
      const b = Math.max(0, Math.min(255, rgb.b + percent));
      return rgbToHex(r, g, b);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // İlk yükleme
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canSubmit = topic.trim().length > 0 && !loading;

  const handleGenerate = useCallback(async () => {
    if (!canSubmit) {
      if (!topic.trim()) setError('Lütfen konu alanını doldurun.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const resp = await axios.post<BlogResponse>('/api/generate', { topic: topic.trim(), tone });
      setData(resp.data);
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Bilinmeyen hata';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [canSubmit, topic, tone]);

  const handleRegenerate = useCallback(async () => {
    if (!topic.trim()) return;
    await handleGenerate();
  }, [handleGenerate, topic]);

  const handleRandomTopic = useCallback(async () => {
    const topics = [
      'Yapay zekanın eğitime etkisi',
      'Sürdürülebilir yaşam pratikleri',
      'Dijital detoks ve zihinsel sağlık',
      'Uzaktan çalışmanın geleceği',
      'Blockchain teknolojisinin kullanım alanları',
      'Minimalist yaşam tarzı',
      'Sosyal medyanın toplum üzerindeki etkileri',
      'Yenilenebilir enerji kaynaklarının önemi',
      'Nöropazarlama ve tüketici davranışları',
      'Metaverse ve sanal gerçeklik',
      'Kahve kültürünün tarihi',
      'Meditasyon ve farkındalık pratiği',
      'Kriptopara ve dijital ekonomi',
      'İklim değişikliğiyle mücadele yöntemleri',
      'Sıfır atık yaşam tarzı',
      'Podcast kültürünün yükselişi',
      'Yapay zeka ve sanat',
      'Dijital göçebelik ve seyahat',
      'Biyohacking ve kişisel gelişim',
      'E-spor endüstrisi',
    ];
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    setTopic(randomTopic);
    
    // Konuyu yazdıktan sonra otomatik olarak blog yazısını oluştur
    setLoading(true);
    setError(null);
    try {
      const resp = await axios.post<BlogResponse>('/api/generate', { topic: randomTopic, tone });
      setData(resp.data);
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Bilinmeyen hata';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [tone]);

  const handleGenerateParagraph = useCallback(async () => {
    if (!topic.trim() || paraLoading) {
      if (!topic.trim()) setParaError('Lütfen konu alanını doldurun.');
      return;
    }
    setParaLoading(true);
    setParaError(null);
    try {
      const resp = await axios.post<{ paragraph: string; wordCount: number }>(
        '/api/paragraph',
        { prompt: topic.trim() }
      );
      setParagraph(resp.data.paragraph || '');
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Bilinmeyen hata';
      setParaError(msg);
    } finally {
      setParaLoading(false);
    }
  }, [topic, paraLoading]);

  const htmlContent = useMemo(() => {
    if (!data) return '';
    const sectionsHtml = (data.sections || [])
      .map((s) => `<section><h2 style="font-weight: bold;">${escapeHtml(s.heading)}</h2><p>${escapeHtml(s.body)}</p></section>`) // basic escaping
      .join('\n');
    const conclusionHtml = data.conclusion ? `<section><h2 style="font-weight: bold;">Sonuç</h2><p>${escapeHtml(data.conclusion)}</p></section>` : '';
    return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>${escapeHtml(
      data.seo_title || data.title
    )}</title><meta name="description" content="${escapeHtml(
      data.seo_description || ''
    )}"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><article><h1 style="font-weight: bold;">${escapeHtml(
      data.title
    )}</h1><p>${escapeHtml(data.intro)}</p>${sectionsHtml}${conclusionHtml}</article></body></html>`;
  }, [data]);

  const markdownContent = useMemo(() => {
    if (!htmlContent) return '';
    return htmlToMarkdown(htmlContent);
  }, [htmlContent]);

  return (
    <div style={styles.appBg}>
      <style jsx global>{`
        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          pointer-events: none;
        }
      `}</style>
      <div style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brand}>AKA Software</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 14, color: '#4b5563' }}>
              Hoş geldin, <strong>{user?.name || 'Kullanıcı'}</strong>
            </span>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Çıkış Yap
            </button>
          </div>
        </div>
      </div>

      <main style={styles.mainContent}>
        <div style={styles.container}>
          <section style={styles.card}>
            <h2 style={styles.cardTitle}>Konu ve Ton</h2>
            <div style={styles.formGrid}>
              <div style={styles.formControl}>
                <label htmlFor="topic" style={styles.label}>Konu</label>
                <input
                  id="topic"
                  type="text"
                  placeholder="Tek cümle konu..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.formControl}>
                <label htmlFor="tone" style={styles.label}>Ton</label>
                <select
                  id="tone"
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Tone)}
                  style={styles.input}
                >
                  <option value="akademik">Akademik</option>
                  <option value="samimi">Samimi</option>
                  <option value="hikâye">Hikâye</option>
                </select>
              </div>
            </div>
            <div style={styles.buttonGroup}>
              <button
                onClick={handleGenerate}
                style={{ ...styles.btn, ...styles.btnPrimary }}
                disabled={!topic.trim() || loading}
              >
                {loading ? 'Oluşturuluyor...' : 'Oluştur'}
              </button>
              <button
                onClick={handleRegenerate}
                style={{ ...styles.btn, ...styles.btnNeutral }}
                disabled={!topic.trim() || loading}
              >
                {loading ? 'Bekleyin...' : 'Yeniden üret'}
              </button>
              <button
                onClick={handleRandomTopic}
                style={{ ...styles.btn, ...styles.btnRandom }}
                disabled={loading}
              >
                {loading ? 'Oluşturuluyor...' : 'Rastgele Konu'}
              </button>
            </div>
            {error && (
              <div style={styles.error}>Hata: {error}</div>
            )}
            {paraError && null}
          </section>

          <section style={styles.gridSingle}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Önizleme</h3>
              <div style={{ border: '1px solid #e9ecff', borderRadius: 14, overflow: 'hidden', background: '#ffffff' }}>
                <Preview data={data} />
              </div>
            </div>
          </section>

          {/* Gemini paragraf bölümü kaldırıldı */}
        </div>
      </main>

      {/* Sol alt köşede sabit indirme butonları */}
      <div style={styles.downloadButtons}>
        <button
          onClick={() => data && downloadFile('blog.html', htmlContent)}
          disabled={!data}
          style={{ 
            ...styles.btn, 
            ...styles.btnSmall, 
            background: scrollGradient,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(124, 58, 237, 0.4)',
            opacity: !data ? 0.6 : 1 
          }}
        >
          Download HTML
        </button>
        <button
          onClick={() => data && downloadFile('blog.md', markdownContent)}
          disabled={!data}
          style={{ 
            ...styles.btn, 
            ...styles.btnSmall, 
            background: scrollGradient,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(124, 58, 237, 0.4)',
            opacity: !data ? 0.6 : 1 
          }}
        >
          Download Markdown
        </button>
      </div>

      {/* Sağ alt köşede yukarı çıkma butonu */}
      {showScrollTop && (
        <button onClick={scrollToTop} style={styles.scrollTopButton}>
          ↑
        </button>
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.tagline}>Tek cümleden profesyonel blog yazısına</div>
        </div>
      </footer>
    </div>
  );
}

export default DashboardPage;

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const styles: Record<string, React.CSSProperties> = {
  appBg: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 25%, #fef3c7 50%, #fed7aa 75%, #fecaca 100%)',
    color: '#0b1021',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px) saturate(180%)',
    borderBottom: '1px solid rgba(167, 139, 250, 0.2)',
    boxShadow: '0 4px 24px rgba(124, 58, 237, 0.15)',
  },
  headerInner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '18px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  logoutBtn: {
    padding: '10px 20px',
    borderRadius: 10,
    border: 'none',
    background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    color: '#fff',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(124, 58, 237, 0.4)',
  },
  brand: {
    fontWeight: 800,
    letterSpacing: 0.5,
    fontSize: 22,
    background: 'linear-gradient(135deg, #7c3aed 0%, #f97316 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  tagline: {
    fontSize: 13,
    fontWeight: 700,
    background: 'linear-gradient(135deg, #6d28d9 0%, #ea580c 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  footer: {
    marginTop: 'auto',
    padding: '32px 24px',
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px) saturate(180%)',
    borderTop: '1px solid rgba(251, 146, 60, 0.2)',
    boxShadow: '0 -4px 24px rgba(249, 115, 22, 0.15)',
  },
  footerContent: {
    maxWidth: 1200,
    margin: '0 auto',
    textAlign: 'center',
  },
  buttonGroup: {
    display: 'flex',
    gap: 12,
    marginTop: 20,
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  container: {
    maxWidth: 1200,
    margin: '32px auto',
    padding: '0 24px 32px',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    width: '100%',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.9)',
    border: '1px solid rgba(167, 139, 250, 0.3)',
    borderRadius: 20,
    boxShadow: '0 10px 40px rgba(124, 58, 237, 0.15), 0 0 1px rgba(249, 115, 22, 0.1)',
    padding: 28,
    transition: 'all 0.3s ease',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 20,
    background: 'linear-gradient(135deg, #7c3aed 0%, #f97316 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '-0.5px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 240px',
    gap: 16,
    alignItems: 'end',
  },
  formControl: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  label: {
    fontWeight: 600,
    fontSize: 14,
    color: '#374151',
    letterSpacing: '0.3px',
  },
  input: {
    padding: '14px 16px',
    borderRadius: 12,
    border: '2px solid rgba(167, 139, 250, 0.3)',
    background: '#fff',
    outline: 'none',
    fontSize: 15,
    transition: 'all 0.3s ease',
    boxShadow: '0 1px 3px rgba(124, 58, 237, 0.1)',
  },
  gridSingle: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 16,
  },
  codeBlock: {
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    color: '#e2e8f0',
    padding: 20,
    borderRadius: 16,
    border: '1px solid #334155',
    overflow: 'auto',
    maxHeight: 520,
    fontSize: 13,
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
  },
  btn: {
    padding: '14px 24px',
    borderRadius: 12,
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 15,
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  } as React.CSSProperties,
  btnPrimary: {
    background: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
    color: '#fff',
    boxShadow: '0 4px 12px rgba(251, 146, 60, 0.4)',
    fontWeight: 600,
  },
  btnNeutral: {
    background: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
    color: '#fff',
    boxShadow: '0 4px 12px rgba(251, 146, 60, 0.4)',
    fontWeight: 600,
  },
  btnSuccess: {
    background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    color: '#fff',
  },
  btnInfo: {
    background: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
    color: '#fff',
  },
  btnRandom: {
    background: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
    color: '#fff',
    boxShadow: '0 4px 12px rgba(251, 146, 60, 0.4)',
    fontWeight: 600,
  },
  error: {
    marginTop: 16,
    padding: '12px 16px',
    borderRadius: 10,
    background: '#fef2f2',
    color: '#dc2626',
    fontWeight: 500,
    fontSize: 14,
    border: '1px solid #fecaca',
  },
  downloadButtons: {
    position: 'fixed',
    bottom: 24,
    left: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    zIndex: 100,
  },
  btnSmall: {
    padding: '10px 16px',
    fontSize: 13,
    fontWeight: 600,
    borderRadius: 10,
  },
  scrollTopButton: {
    position: 'fixed',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: '50%',
    border: 'none',
    background: 'linear-gradient(135deg, #7c3aed 0%, #f97316 100%)',
    color: '#fff',
    fontSize: 26,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(124, 58, 237, 0.4)',
    zIndex: 100,
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};


