// Blog önizleme bileşeni - üretilen içeriği görselleştirir
import React from 'react';

type BlogSection = { heading: string; body: string };
export type BlogResponse = {
  title: string;
  seo_title: string;
  seo_description: string;
  keywords: string[];
  intro: string;
  sections: BlogSection[];
  conclusion?: string;
  reading_time_minutes: number;
  formattedText?: string;
};

type Props = {
  data?: BlogResponse | null;
};

export default function Preview({ data }: Props) {
  if (!data) {
    return (
      <div style={{ padding: 24, color: '#666' }} id="preview">
        İçerik henüz oluşturulmadı. Konu ve ton girerek oluşturun.
      </div>
    );
  }

  if (data.formattedText) {
    // formattedText'i parse et ve düzgün formatla
    const lines = data.formattedText.split('\n');
    const elements: React.ReactNode[] = [];
    
    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      
      // ## ile başlayan satırlar başlık
      if (trimmed.startsWith('## ')) {
        const headingText = trimmed.replace(/^##\s*\d*\.\s*/, '').replace(/^##\s*/, '');
        elements.push(
          <h2 key={idx} style={{ marginTop: 20, marginBottom: 6, fontSize: 20, lineHeight: 1.3, fontWeight: 'bold' }}>
            {headingText}
          </h2>
        );
      }
      // ~ ile başlayan okuma süresi
      else if (trimmed.startsWith('~')) {
        elements.push(
          <p key={idx} style={{ margin: '4px 0 16px', fontSize: 12, color: '#6b7280' }}>
            {trimmed}
          </p>
        );
      }
      // İlk satır başlık
      else if (idx === 0 || (elements.length === 0)) {
        elements.push(
          <h1 key={idx} style={{ marginBottom: 6, fontSize: 26, lineHeight: 1.2, fontWeight: 'bold' }}>
            {trimmed}
          </h1>
        );
      }
      // Normal paragraflar
      else {
        elements.push(
          <p key={idx} style={{ marginTop: idx > 2 ? 12 : 0, fontSize: 16, color: '#111827' }}>
            {trimmed}
          </p>
        );
      }
    });
    
    return (
      <article id="preview" style={{ padding: 24, lineHeight: 1.75 }}>
        {elements}
      </article>
    );
  }

  return (
    <article id="preview" style={{ padding: 24, lineHeight: 1.75 }}>
      <header>
        <h1 style={{ marginBottom: 6, fontSize: 26, lineHeight: 1.2, fontWeight: 'bold' }}>{data.title}</h1>
        <p style={{ margin: '4px 0 16px', fontSize: 12, color: '#6b7280' }}>~{data.reading_time_minutes} dk okuma</p>
        {Array.isArray(data.keywords) && data.keywords.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            {data.keywords.slice(0, 6).map((kw, i) => (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  padding: '4px 8px',
                  borderRadius: 999,
                  fontSize: 12,
                  background: '#eef2ff',
                  color: '#4338ca',
                  border: '1px solid #e0e7ff',
                }}
              >
                {kw}
              </span>
            ))}
          </div>
        )}
        {data.intro && (
          <p style={{ fontSize: 16, color: '#111827' }}>{data.intro}</p>
        )}
      </header>
      {Array.isArray(data.sections) && data.sections.length > 0 && (
        <section style={{ marginTop: 20 }}>
          {data.sections.map((s, idx) => (
            <div key={idx} style={{ marginTop: idx === 0 ? 0 : 20 }}>
              <h2 style={{ marginBottom: 6, fontSize: 20, lineHeight: 1.3, fontWeight: 'bold' }}>{s.heading}</h2>
              <p style={{ fontSize: 16, color: '#111827' }}>{s.body}</p>
            </div>
          ))}
        </section>
      )}
      {data.conclusion && (
        <section style={{ marginTop: 30 }}>
          <h2 style={{ marginBottom: 6, fontSize: 20, lineHeight: 1.3, fontWeight: 'bold' }}>Sonuç</h2>
          <p style={{ fontSize: 16, color: '#111827' }}>{data.conclusion}</p>
        </section>
      )}
    </article>
  );
}


