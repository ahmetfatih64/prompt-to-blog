// Register sayfası - Kullanıcı kaydı
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { register, isAuthenticated } from '../lib/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

    // Şifre eşleşme kontrolü
    if (password !== confirmPassword) {
      setError('Şifreler eşleşmiyor.');
      return;
    }

    setLoading(true);

    try {
      const result = register(name, email, password);
      if (result.success) {
        // Kayıt başarılı - login sayfasına yönlendir
        router.push('/login?registered=true');
      } else {
        setError(result.message || 'Kayıt başarısız.');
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
          <p style={styles.subtitle}>Hesap Oluştur</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label htmlFor="name" style={styles.label}>
              Ad Soyad
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adınız Soyadınız"
              style={styles.input}
              required
            />
          </div>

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
              minLength={6}
            />
            <small style={styles.hint}>En az 6 karakter olmalıdır</small>
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="confirmPassword" style={styles.label}>
              Şifre Tekrar
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              style={styles.input}
              required
            />
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Kaydediliyor...' : 'Kayıt Ol'}
          </button>

          <div style={styles.links}>
            <span style={{ fontSize: 14, color: '#6b7280' }}>Zaten hesabınız var mı?</span>
            <Link href="/login" style={styles.link}>
              Giriş Yap
            </Link>
          </div>
        </form>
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
  hint: {
    fontSize: 12,
    color: '#a78bfa',
    marginTop: -4,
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
    gap: 8,
    marginTop: 8,
  },
  link: {
    color: '#7c3aed',
    fontSize: 14,
    fontWeight: 600,
    textDecoration: 'none',
  },
};

