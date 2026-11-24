'use server';

import { headers } from 'next/headers';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  kvkkAccepted: boolean;
  marketingAccepted?: boolean;
  honeypot?: string;
}

// IP bazlı basit bellek içi hız sınırlama (Rate Limiting): 10 dakikada en fazla 5 istek
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);

  // Bellek şişmesini önlemek için eski kayıtları temizle
  if (rateLimitStore.size > 1000) {
    for (const [key, times] of rateLimitStore.entries()) {
      const active = times.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, active);
      }
    }
  }

  return false;
}

// Spreadsheet Formula Injection (CSV/Formula Injection) koruması
function sanitizeForSpreadsheet(val: string): string {
  const trimmed = val.trim();
  // Formül tetikleyici karakterlerle başlıyorsa tek tırnak ile kaçış sağla
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return "'" + trimmed;
  }
  return trimmed;
}

export async function submitContactForm(data: ContactFormData) {
  // 1. Bot (Honeypot) Koruması: Bot alanı doluysa sessizce başarılı dön (botu engelle)
  if (data.honeypot && data.honeypot.trim() !== '') {
    return { success: true };
  }

  // 2. Rate Limiting (Spam / Brute-Force Koruması)
  const headersList = await headers();
  const forwardedFor = headersList.get('x-forwarded-for');
  const clientIp =
    forwardedFor?.split(',')[0]?.trim() ||
    headersList.get('x-real-ip') ||
    'unknown';

  if (clientIp !== 'unknown' && isRateLimited(clientIp)) {
    return {
      success: false,
      error: 'Çok fazla talep gönderdiniz. Lütfen birkaç dakika sonra tekrar deneyiniz.',
    };
  }

  // 3. KVKK Açık Rıza / Aydınlatma Onayı Kontrolü
  if (data.kvkkAccepted !== true) {
    return {
      success: false,
      error: 'Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz.',
    };
  }

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  // 4. Sunucu Tarafı Zorunlu Alan Kontrolü
  if (!name || !phone || !email || !message) {
    return { success: false, error: 'Lütfen tüm alanları eksiksiz doldurunuz.' };
  }

  // 5. Uzunluk ve Format Sınırları (DDoS / Memory Exhaustion Koruması)
  if (name.length > 100 || phone.length > 35 || email.length > 150 || message.length > 3000) {
    return { success: false, error: 'Gönderilen bilgiler geçerli karakter sınırlarını aşıyor.' };
  }

  const phoneRegex = /^[+\d\s()-]{7,25}$/;
  if (!phoneRegex.test(phone)) {
    return { success: false, error: 'Lütfen geçerli bir telefon numarası giriniz.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: 'Lütfen geçerli bir e-posta adresi giriniz.' };
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('GOOGLE_SHEETS_WEBHOOK_URL environment variable is missing.');
    return { success: false, error: 'Sistem yapılandırma hatası. Lütfen daha sonra tekrar deneyiniz.' };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: sanitizeForSpreadsheet(name),
        phone: sanitizeForSpreadsheet(phone),
        email: sanitizeForSpreadsheet(email),
        message: sanitizeForSpreadsheet(message),
        kvkkAccepted: true,
        marketingAccepted: Boolean(data.marketingAccepted),
        timestamp: new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }),
      }),
      redirect: 'follow',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return { success: true };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    // Güvenlik: Kullanıcıya sunucu iç hata detaylarını ifşa etmiyoruz
    return { success: false, error: 'Mesajınız iletilirken bir hata oluştu. Lütfen daha sonra tekrar deneyiniz.' };
  }
}
