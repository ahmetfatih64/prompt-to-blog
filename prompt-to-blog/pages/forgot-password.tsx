// Forgot Password sayfası - Şifre sıfırlama
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { resetPassword, isAuthenticated } from '../lib/auth';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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
    setSuccess('');
    setLoading(true);

    try {
      const result = resetPassword(email);
      if (result.success) {
        setSuccess(result.message || 'Şifre sıfırlama bağlantısı gönderildi.');
        setEmail('');
      } else {
        setError(result.message || 'Bir hata oluştu.');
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
          <p style={styles.subtitle}>Şifremi Unuttum</p>
        </div>

        <div style={styles.description}>
          <p>
            Email adresinizi girin, size şifre sıfırlama bağlantısı gönderelim.
          </p>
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

          {error && <div style={styles.error}>{error}</div>}
          {success && <div style={styles.success}>{success}</div>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Gönderiliyor...' : 'Şifre Sıfırlama Bağlantısı Gönder'}
          </button>

          <div style={styles.links}>
            <Link href="/login" style={styles.link}>
              ← Giriş sayfasına dön
            </Link>
          </div>
        </form>

        <div style={styles.note}>
          <p style={styles.noteText}>
            <strong>Not:</strong> Bu prototip için şifre sıfırlama gerçekte email göndermez.
            Demo amaçlıdır.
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
    marginBottom: 24,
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
  description: {
    textAlign: 'center',
    marginBottom: 24,
    fontSize: 14,
    color: '#7c3aed',
    lineHeight: 1.5,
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
  success: {
    padding: '12px',
    borderRadius: 8,
    background: 'linear-gradient(135deg, #fed7aa 0%, #fecaca 100%)',
    color: '#9a3412',
    fontSize: 14,
    fontWeight: 600,
    border: '1px solid rgba(251, 146, 60, 0.3)',
  },
  links: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: 8,
  },
  link: {
    color: '#7c3aed',
    fontSize: 14,
    fontWeight: 600,
    textDecoration: 'none',
  },
  note: {
    marginTop: 24,
    padding: 16,
    background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
    borderRadius: 12,
    border: '1px solid rgba(167, 139, 250, 0.3)',
  },
  noteText: {
    fontSize: 12,
    color: '#6d28d9',
    lineHeight: 1.6,
    margin: 0,
    fontWeight: 600,
  },
};

