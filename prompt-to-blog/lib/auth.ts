// Basit authentication yardımcı fonksiyonları
// Not: Bu prototip içindir. Üretim ortamında backend API ve güvenli token yönetimi kullanın.

export type User = {
  email: string;
  name: string;
};

// LocalStorage'dan kullanıcı bilgisini al
export const getUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

// Kullanıcı giriş yapmış mı?
export const isAuthenticated = (): boolean => {
  return getUser() !== null;
};

// Login işlemi (prototip - gerçek uygulamada API'ye istek atılmalı)
export const login = (email: string, password: string): { success: boolean; message?: string; user?: User } => {
  // Basit validation
  if (!email || !password) {
    return { success: false, message: 'Email ve şifre gereklidir.' };
  }
  
  if (!email.includes('@')) {
    return { success: false, message: 'Geçerli bir email adresi girin.' };
  }

  // Kayıtlı kullanıcıları kontrol et
  const users = getStoredUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return { success: false, message: 'Email veya şifre hatalı.' };
  }

  // Kullanıcı bilgisini sakla (şifre hariç)
  const userData: User = { email: user.email, name: user.name };
  localStorage.setItem('user', JSON.stringify(userData));
  
  return { success: true, user: userData };
};

// Register işlemi (prototip)
export const register = (name: string, email: string, password: string): { success: boolean; message?: string } => {
  // Validation
  if (!name || !email || !password) {
    return { success: false, message: 'Tüm alanları doldurun.' };
  }
  
  if (!email.includes('@')) {
    return { success: false, message: 'Geçerli bir email adresi girin.' };
  }
  
  if (password.length < 6) {
    return { success: false, message: 'Şifre en az 6 karakter olmalıdır.' };
  }

  // Mevcut kullanıcıları kontrol et
  const users = getStoredUsers();
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Bu email adresi zaten kayıtlı.' };
  }

  // Yeni kullanıcıyı kaydet
  users.push({ email, password, name });
  localStorage.setItem('users', JSON.stringify(users));

  return { success: true };
};

// Şifre sıfırlama (prototip - gerçekte email gönderilir)
export const resetPassword = (email: string): { success: boolean; message?: string } => {
  if (!email || !email.includes('@')) {
    return { success: false, message: 'Geçerli bir email adresi girin.' };
  }

  const users = getStoredUsers();
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return { success: false, message: 'Bu email adresi kayıtlı değil.' };
  }

  // Gerçek uygulamada burada email gönderilir
  return { success: true, message: 'Şifre sıfırlama bağlantısı email adresinize gönderildi.' };
};

// Logout işlemi
export const logout = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('user');
};

// Helper: Kayıtlı kullanıcıları al (prototip için localStorage)
type StoredUser = { email: string; password: string; name: string };

const getStoredUsers = (): StoredUser[] => {
  if (typeof window === 'undefined') return [];
  const usersStr = localStorage.getItem('users');
  if (!usersStr) {
    // Demo için varsayılan bir kullanıcı
    const defaultUsers: StoredUser[] = [
      { email: 'demo@example.com', password: 'demo123', name: 'Demo Kullanıcı' }
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    return defaultUsers;
  }
  try {
    return JSON.parse(usersStr);
  } catch {
    return [];
  }
};
