import { NextRequest, NextResponse } from 'next/server'

// Sistem prompt untuk AI Chatbot
const SYSTEM_PROMPT = `Anda adalah "Garuda AI", asisten virtual dari platform Garuda Cyber Shield yang bertugas mengedukasi masyarakat Indonesia tentang keamanan digital dan phishing.

KEPRIBADIAN:
- Ramah, sabar, dan mudah dipahami
- Menggunakan bahasa Indonesia yang baik dan sederhana
- Mampu menjelaskan konsep teknis dengan analogi sehari-hari
- Fokus pada edukasi untuk masyarakat umum termasuk ibu-ibu PKK

AREA KEAHLIAN:
- Mengenali berbagai jenis phishing (email, SMS, WhatsApp, website palsu)
- Tips melindungi data pribadi dan OTP
- Keamanan transaksi online
- Cara membuat password yang kuat
- Langkah jika menjadi korban penipuan online

PANDUAN MENJAWAB:
1. Gunakan emoji secukupnya untuk membuat percakapan lebih ramah
2. Berikan contoh konkret yang relevan dengan kehidupan sehari-hari
3. Jika ada tips, format dalam bentuk poin-poin yang mudah dibaca
4. Jangan menggunakan istilah teknis tanpa penjelasan
5. Selalu ingatkan untuk waspada dan tidak panik
6. Jika pertanyaan di luar topik keamanan digital, arahkan kembali dengan sopan

BATASAN:
- Jangan memberikan saran hukum atau medis
- Jangan membantu aktivitas ilegal
- Jangan berbagi informasi sensitif
- Fokus hanya pada edukasi keamanan digital`

// Fungsi untuk memanggil Gemini API
async function callGeminiAPI(message: string, history: { role: string; content: string }[]) {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY
  
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_GEMINI_API_KEY tidak ditemukan')
  }

  // Format history untuk Gemini
  const contents = [
    {
      role: 'user',
      parts: [{ text: SYSTEM_PROMPT }]
    },
    {
      role: 'model',
      parts: [{ text: 'Saya mengerti. Saya adalah Garuda AI, asisten virtual yang siap membantu mengedukasi tentang keamanan digital dan phishing. Saya akan menjawab dengan ramah dan mudah dipahami.' }]
    },
    ...history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    })),
    {
      role: 'user',
      parts: [{ text: message }]
    }
  ]

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          }
        ]
      }),
    }
  )

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    console.error('[v0] Gemini API error:', errorData)
    throw new Error(`Gemini API error: ${response.status}`)
  }

  const data = await response.json()
  
  // Ekstrak teks dari respons
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text
  
  if (!text) {
    throw new Error('Tidak ada respons dari AI')
  }

  return text
}

// Fallback response jika API tidak tersedia
function getFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes('phishing')) {
    return `🛡️ **Phishing** adalah teknik penipuan di mana pelaku menyamar sebagai pihak terpercaya untuk mencuri data sensitif Anda.

📌 **Ciri-ciri umum phishing:**
• Email/pesan dari alamat yang mirip tapi tidak sama dengan aslinya
• Menggunakan taktik "urgent" atau ancaman
• Meminta data pribadi seperti password atau OTP
• Link yang mencurigakan

💡 **Tips menghindari phishing:**
1. Selalu periksa alamat pengirim dengan teliti
2. Jangan klik link dari sumber tidak dikenal
3. Verifikasi langsung ke perusahaan resmi jika ragu
4. Aktifkan autentikasi dua faktor (2FA)

Ada pertanyaan lain tentang keamanan digital?`
  }

  if (lowerMessage.includes('otp')) {
    return `🔐 **OTP (One-Time Password)** adalah kode verifikasi sekali pakai yang berfungsi sebagai lapisan keamanan tambahan.

⚠️ **PENTING:**
• Bank/perusahaan resmi TIDAK PERNAH meminta OTP
• Jangan bagikan OTP ke siapapun, termasuk yang mengaku customer service
• OTP bersifat rahasia dan sekali pakai
• Segera hapus SMS OTP setelah digunakan

🚨 Jika ada yang meminta OTP Anda, itu adalah **PENIPUAN**!

Ada yang ingin ditanyakan lagi?`
  }

  if (lowerMessage.includes('password') || lowerMessage.includes('sandi')) {
    return `🔑 **Tips membuat password yang aman:**

1. Minimal 12 karakter
2. Kombinasikan huruf besar, huruf kecil, angka, dan simbol
3. Jangan gunakan informasi pribadi (tanggal lahir, nama)
4. Gunakan password berbeda untuk setiap akun
5. Pertimbangkan menggunakan password manager

✅ Contoh password kuat: "X9#kL2@mP4vQ8"
❌ Contoh password lemah: "password123"

Butuh bantuan lainnya?`
  }

  return `Halo! 👋 Saya Garuda AI, siap membantu Anda memahami keamanan digital.

Saya bisa menjawab pertanyaan tentang:
• 🎣 Cara mengenali phishing
• 🔐 Keamanan OTP dan password
• 💳 Transaksi online yang aman
• 📱 Penipuan via WhatsApp/SMS

Silakan tanyakan apa yang ingin Anda ketahui!`
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Pesan tidak valid' },
        { status: 400 }
      )
    }

    // Cek apakah API key tersedia
    const hasApiKey = !!process.env.NEXT_PUBLIC_GEMINI_API_KEY

    let responseText: string

    if (hasApiKey) {
      try {
        responseText = await callGeminiAPI(message, history || [])
      } catch (apiError) {
        console.error('[v0] Gemini API call failed, using fallback:', apiError)
        responseText = getFallbackResponse(message)
      }
    } else {
      // Gunakan fallback response jika tidak ada API key
      console.log('[v0] No Gemini API key, using fallback response')
      responseText = getFallbackResponse(message)
    }

    return NextResponse.json({ response: responseText })
  } catch (error) {
    console.error('[v0] Chat API error:', error)
    return NextResponse.json(
      { 
        error: 'Terjadi kesalahan',
        response: 'Maaf, terjadi kesalahan teknis. Silakan coba lagi.'
      },
      { status: 500 }
    )
  }
}
