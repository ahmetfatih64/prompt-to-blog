import React from 'react';
import type { NextPageContext } from 'next';

type Props = {
  statusCode?: number;
  message?: string;
};

function ErrorPage({ statusCode, message }: Props) {
  const title = statusCode === 404 ? 'Sayfa bulunamadı' : 'Bir hata oluştu';
  const detail = message || (statusCode ? `Sunucudan ${statusCode} döndü.` : 'İstemci tarafında bir hata oluştu.');

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0b0b' }}>
      <div style={{ background: '#fff', borderRadius: 14, padding: 24, width: 'min(560px, 92vw)', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>{title}</h1>
        <p style={{ marginTop: 10, color: '#374151' }}>{detail}</p>
        <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
          <button onClick={() => (location.href = '/')} style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #e5e7eb', background: '#111827', color: '#fff' }}>
            Ana sayfaya dön
          </button>
          <button onClick={() => location.reload()} style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #e5e7eb', background: '#f3f4f6', color: '#111827' }}>
            Yenile
          </button>
        </div>
      </div>
    </div>
  );
}

ErrorPage.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res?.statusCode ?? err?.statusCode ?? 500;
  const message = (err as any)?.message;
  return { statusCode, message } as Props;
};

export default ErrorPage;



