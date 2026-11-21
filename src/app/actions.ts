'use server';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  honeypot?: string;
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

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  // 2. Sunucu Tarafı Zorunlu Alan Kontrolü
  if (!name || !phone || !email || !message) {
    return { success: false, error: 'Lütfen tüm alanları eksiksiz doldurunuz.' };
  }

  // 3. Uzunluk ve Format Sınırları (DDoS / Memory Exhaustion Koruması)
  if (name.length > 100 || phone.length > 35 || email.length > 150 || message.length > 3000) {
    return { success: false, error: 'Gönderilen bilgiler geçerli karakter sınırlarını aşıyor.' };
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
