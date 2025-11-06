// Ana sayfa - Login'e veya Dashboard'a yönlendirme
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { isAuthenticated } from '../lib/auth';

export default function IndexPage() {
  const router = useRouter();

  useEffect(() => {
    // Giriş yapmışsa dashboard'a, yapmamışsa login'e yönlendir
    if (isAuthenticated()) {
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  }, [router]);

  // Yönlendirme olana kadar loading göster
  return (
    <div style={styles.container}>
      <div style={styles.loading}>Yükleniyor...</div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'radial-gradient(900px 500px at -10% -10%, #fff7d6 0%, transparent 50%), radial-gradient(900px 500px at 110% -10%, #ffe08a 0%, transparent 45%), linear-gradient(180deg, #0b0b0b 0%, #111111 100%)',
  },
  loading: {
    fontSize: 18,
    color: '#4b5563',
    fontWeight: 500,
  },
};
