// Login sayfası - Kullanıcı girişi
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { login, isAuthenticated } from '../lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Zaten giriş yapmışsa dashboard'a yönlendir
  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = login(email, password);
      if (result.success) {
        router.push('/dashboard');
      } else {
        setError(result.message || 'Giriş başarısız.');
      }
    } catch (err) {
      setError('Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>AKA Software</h1>
          <p style={styles.subtitle}>Giriş Yap</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.label}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@email.com"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="password" style={styles.label}>
              Şifre
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={styles.input}
              required
            />
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>

          <div style={styles.links}>
            <Link href="/forgot-password" style={styles.link}>
              Şifremi unuttum
            </Link>
            <span style={styles.divider}>•</span>
            <Link href="/register" style={styles.link}>
              Kayıt Ol
            </Link>
          </div>
        </form>

        <div style={styles.demo}>
          <p style={styles.demoText}>
            <strong>Demo Kullanıcı:</strong>
            <br />
            Email: demo@example.com
            <br />
            Şifre: demo123
          </p>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 25%, #fef3c7 50%, #fed7aa 75%, #fecaca 100%)',
    padding: '20px',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.9)',
    border: '1px solid rgba(167, 139, 250, 0.3)',
    borderRadius: 20,
    boxShadow: '0 20px 60px rgba(124, 58, 237, 0.25)',
    padding: '40px',
    width: '100%',
    maxWidth: 440,
  },
  header: {
    textAlign: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 800,
    background: 'linear-gradient(135deg, #7c3aed 0%, #f97316 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7c3aed',
    fontWeight: 600,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 600,
    color: '#374151',
  },
  input: {
    padding: '12px 16px',
    borderRadius: 12,
    border: '2px solid rgba(167, 139, 250, 0.3)',
    fontSize: 15,
    outline: 'none',
    transition: 'all 0.2s',
    boxShadow: '0 1px 3px rgba(124, 58, 237, 0.1)',
  },
  button: {
    padding: '14px',
    borderRadius: 12,
    border: 'none',
    background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    color: '#fff',
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 8,
    boxShadow: '0 4px 12px rgba(124, 58, 237, 0.4)',
  },
  error: {
    padding: '12px',
    borderRadius: 8,
    background: '#fee2e2',
    color: '#991b1b',
    fontSize: 14,
    fontWeight: 500,
  },
  links: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  link: {
    color: '#7c3aed',
    fontSize: 14,
    fontWeight: 600,
    textDecoration: 'none',
  },
  divider: {
    color: '#c4b5fd',
  },
  demo: {
    marginTop: 24,
    padding: 16,
    background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
    borderRadius: 12,
    textAlign: 'center',
    border: '1px solid rgba(167, 139, 250, 0.3)',
  },
  demoText: {
    fontSize: 13,
    color: '#6d28d9',
    lineHeight: 1.6,
    fontWeight: 600,
  },
};

