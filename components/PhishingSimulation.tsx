"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mail, 
  MessageCircle, 
  Link2, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  ChevronRight,
  Trophy,
  RotateCcw,
  Shield
} from 'lucide-react'

// Tipe untuk simulasi phishing
interface PhishingScenario {
  id: string
  type: 'email' | 'whatsapp' | 'link'
  title: string
  content: string
  sender?: string
  isPhishing: boolean
  explanation: string
  redFlags?: string[]
}

// Data simulasi phishing
const phishingScenarios: PhishingScenario[] = [
  {
    id: '1',
    type: 'email',
    title: 'Verifikasi Akun Bank',
    sender: 'security@bni-secure.com',
    content: 'URGENT! Akun BNI Anda telah diblokir karena aktivitas mencurigakan. Klik link berikut untuk verifikasi dalam 24 jam atau akun Anda akan ditutup permanen: http://bni-verify.xyz/login',
    isPhishing: true,
    explanation: 'Ini adalah email phishing! Bank resmi tidak pernah meminta data melalui email dengan ancaman waktu.',
    redFlags: [
      'Domain email palsu (bni-secure.com bukan bni.co.id)',
      'Menggunakan taktik "urgent" dan ancaman',
      'Link mencurigakan dengan domain .xyz',
      'Meminta klik link untuk verifikasi'
    ]
  },
  {
    id: '2',
    type: 'whatsapp',
    title: 'Hadiah dari Shopee',
    sender: '+62 812-xxxx-xxxx',
    content: 'Selamat! Anda terpilih memenangkan hadiah Rp 5.000.000 dari Shopee Lucky Draw! 🎉 Klaim sekarang di: shopee-hadiah.web.id. Masukkan kode OTP yang akan dikirim. Terbatas hari ini saja!',
    isPhishing: true,
    explanation: 'Ini adalah penipuan! Shopee tidak pernah meminta OTP melalui WhatsApp atau memberikan hadiah melalui link tidak resmi.',
    redFlags: [
      'Pesan dari nomor tidak dikenal',
      'Domain website palsu (bukan shopee.co.id)',
      'Meminta kode OTP',
      'Terlalu bagus untuk jadi kenyataan'
    ]
  },
  {
    id: '3',
    type: 'email',
    title: 'Notifikasi Pembayaran Tokopedia',
    sender: 'noreply@tokopedia.com',
    content: 'Terima kasih atas pembelian Anda di Tokopedia. Pesanan #TKP-2024-xxxxx telah berhasil dibayar. Detail pesanan dapat dilihat di aplikasi Tokopedia Anda. Hubungi Customer Service jika ada pertanyaan.',
    isPhishing: false,
    explanation: 'Email ini AMAN. Email resmi dari Tokopedia dengan domain yang benar dan tidak meminta data sensitif atau klik link mencurigakan.',
    redFlags: []
  },
  {
    id: '4',
    type: 'link',
    title: 'Login Instagram',
    sender: 'www.instagram-login.com/verify',
    content: 'Seseorang mencoba masuk ke akun Instagram Anda dari perangkat baru. Jika ini bukan Anda, segera amankan akun dengan login di link ini.',
    isPhishing: true,
    explanation: 'Link phishing! Domain instagram-login.com adalah palsu. Instagram resmi menggunakan instagram.com.',
    redFlags: [
      'Domain palsu (instagram-login.com)',
      'Taktik menakut-nakuti',
      'Meminta login melalui link eksternal'
    ]
  },
  {
    id: '5',
    type: 'whatsapp',
    title: 'Konfirmasi Pesanan Gojek',
    sender: 'Gojek Indonesia (Verified)',
    content: 'Hi, pesanan GoFood Anda #GF-123456 sedang dalam perjalanan. Driver: Budi (Rp 25.000). Lacak pesanan di aplikasi Gojek. Terima kasih telah menggunakan Gojek!',
    isPhishing: false,
    explanation: 'Pesan ini AMAN. Notifikasi resmi Gojek tidak meminta data pribadi dan hanya memberikan informasi pesanan.',
    redFlags: []
  },
  {
    id: '6',
    type: 'email',
    title: 'Reset Password Gmail',
    sender: 'no-reply@accounts.google.com',
    content: 'Permintaan reset password telah dibuat untuk akun Google Anda. Jika Anda tidak melakukan permintaan ini, abaikan email ini. Password Anda tidak akan berubah kecuali Anda klik link di bawah.',
    isPhishing: false,
    explanation: 'Email ini AMAN. Email resmi Google dengan domain accounts.google.com dan tidak memaksa pengguna untuk bertindak.',
    redFlags: []
  },
]

// Icon berdasarkan tipe
const getTypeIcon = (type: PhishingScenario['type']) => {
  switch (type) {
    case 'email':
      return Mail
    case 'whatsapp':
      return MessageCircle
    case 'link':
      return Link2
  }
}

// Komponen card simulasi
function SimulationCard({ 
  scenario, 
  onAnswer 
}: { 
  scenario: PhishingScenario
  onAnswer: (isCorrect: boolean) => void 
}) {
  const [answered, setAnswered] = useState(false)
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null)
  const Icon = getTypeIcon(scenario.type)

  const handleAnswer = (answer: boolean) => {
    setUserAnswer(answer)
    setAnswered(true)
    const isCorrect = answer === scenario.isPhishing
    setTimeout(() => onAnswer(isCorrect), 1500)
  }

  const isCorrect = userAnswer === scenario.isPhishing

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="hologram-card rounded-2xl overflow-hidden"
    >
      {/* Card header */}
      <div className="px-6 py-4 border-b border-[#22D3EE]/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            scenario.type === 'email' 
              ? 'bg-blue-500/20 text-blue-400'
              : scenario.type === 'whatsapp'
              ? 'bg-green-500/20 text-green-400'
              : 'bg-purple-500/20 text-purple-400'
          }`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-white">{scenario.title}</h3>
            <p className="text-xs text-[#94A3B8]">{scenario.sender}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          scenario.type === 'email'
            ? 'bg-blue-500/10 text-blue-400'
            : scenario.type === 'whatsapp'
            ? 'bg-green-500/10 text-green-400'
            : 'bg-purple-500/10 text-purple-400'
        }`}>
          {scenario.type === 'email' ? 'Email' : scenario.type === 'whatsapp' ? 'WhatsApp' : 'Link'}
        </span>
      </div>

      {/* Card content */}
      <div className="p-6">
        <div className="glass rounded-xl p-4 mb-6">
          <p className="text-sm text-[#F8FAFC] leading-relaxed">
            {scenario.content}
          </p>
        </div>

        {/* Answer buttons or result */}
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="buttons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(false)}
                className="flex-1 py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 font-semibold flex items-center justify-center gap-2 hover:bg-green-500/20 transition-colors"
              >
                <CheckCircle className="w-5 h-5" />
                AMAN
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(true)}
                className="flex-1 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-semibold flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors"
              >
                <XCircle className="w-5 h-5" />
                PHISHING
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-4 rounded-xl ${
                isCorrect 
                  ? 'bg-green-500/10 border border-green-500/30' 
                  : 'bg-red-500/10 border border-red-500/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-400" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-400" />
                )}
                <span className={`font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                  {isCorrect ? 'Benar!' : 'Kurang Tepat!'}
                </span>
              </div>
              <p className="text-sm text-[#94A3B8] mb-3">{scenario.explanation}</p>
              
              {scenario.redFlags && scenario.redFlags.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[#22D3EE]/10">
                  <p className="text-xs text-[#94A3B8] mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Tanda-tanda Phishing:
                  </p>
                  <ul className="space-y-1">
                    {scenario.redFlags.map((flag, i) => (
                      <li key={i} className="text-xs text-red-400 flex items-start gap-2">
                        <span className="text-red-400">•</span>
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function PhishingSimulation() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [showIntro, setShowIntro] = useState(true)

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1)
    }

    setTimeout(() => {
      if (currentIndex < phishingScenarios.length - 1) {
        setCurrentIndex(prev => prev + 1)
      } else {
        setIsComplete(true)
      }
    }, 500)
  }

  const resetSimulation = () => {
    setCurrentIndex(0)
    setScore(0)
    setIsComplete(false)
    setShowIntro(true)
  }

  const getScoreMessage = () => {
    const percentage = (score / phishingScenarios.length) * 100
    if (percentage >= 80) return { text: 'Luar Biasa!', color: 'text-green-400', emoji: '🏆' }
    if (percentage >= 60) return { text: 'Bagus!', color: 'text-blue-400', emoji: '👍' }
    if (percentage >= 40) return { text: 'Cukup Baik', color: 'text-yellow-400', emoji: '💪' }
    return { text: 'Perlu Belajar Lagi', color: 'text-red-400', emoji: '📚' }
  }

  return (
    <section id="simulation" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            Uji Kemampuan <span className="text-[#22D3EE]">Anti-Phishing</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto text-pretty">
            Latih kemampuan Anda mengenali pesan phishing dengan simulasi interaktif. 
            Pilih apakah pesan tersebut AMAN atau PHISHING!
          </p>
        </motion.div>

        {/* Simulation content */}
        <AnimatePresence mode="wait">
          {showIntro ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="hologram-card rounded-3xl p-8 text-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center"
              >
                <Shield className="w-10 h-10 text-white" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Siap Menguji Kemampuan Anda?
              </h3>
              <p className="text-[#94A3B8] mb-6 max-w-md mx-auto">
                Anda akan melihat {phishingScenarios.length} skenario berbeda termasuk email, 
                WhatsApp, dan link mencurigakan. Identifikasi mana yang phishing!
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center mb-8">
                <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-[#94A3B8]">Email Palsu</span>
                </div>
                <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-[#94A3B8]">WhatsApp Scam</span>
                </div>
                <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-[#94A3B8]">Link Phishing</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowIntro(false)}
                className="cyber-button text-lg px-8 py-4"
              >
                <span className="flex items-center gap-2">
                  Mulai Simulasi
                  <ChevronRight className="w-5 h-5" />
                </span>
              </motion.button>
            </motion.div>
          ) : isComplete ? (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hologram-card rounded-3xl p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center"
              >
                <Trophy className="w-12 h-12 text-white" />
              </motion.div>

              <h3 className="text-3xl font-bold text-white mb-2">
                Simulasi Selesai!
              </h3>
              <p className="text-6xl mb-2">{getScoreMessage().emoji}</p>
              <p className={`text-2xl font-bold mb-4 ${getScoreMessage().color}`}>
                {getScoreMessage().text}
              </p>

              <div className="glass rounded-2xl p-6 mb-8 inline-block">
                <p className="text-[#94A3B8] mb-2">Skor Anda</p>
                <p className="text-5xl font-bold text-white">
                  {score}<span className="text-[#94A3B8] text-2xl">/{phishingScenarios.length}</span>
                </p>
                <p className="text-[#22D3EE] mt-2">
                  {Math.round((score / phishingScenarios.length) * 100)}% Akurasi
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetSimulation}
                  className="cyber-button px-6 py-3"
                >
                  <span className="flex items-center gap-2">
                    <RotateCcw className="w-5 h-5" />
                    Coba Lagi
                  </span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3 rounded-xl border border-[#22D3EE]/30 text-[#22D3EE] font-semibold"
                >
                  <span className="flex items-center gap-2">
                    Pelajari Lebih Lanjut
                    <ChevronRight className="w-5 h-5" />
                  </span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="simulation" className="space-y-6">
              {/* Progress bar */}
              <div className="glass rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#94A3B8]">
                    Skenario {currentIndex + 1} dari {phishingScenarios.length}
                  </span>
                  <span className="text-sm text-[#22D3EE]">
                    Skor: {score}/{currentIndex}
                  </span>
                </div>
                <div className="h-2 bg-[#1E293B] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIndex + 1) / phishingScenarios.length) * 100}%` }}
                    className="h-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] rounded-full"
                  />
                </div>
              </div>

              {/* Simulation card */}
              <AnimatePresence mode="wait">
                <SimulationCard
                  key={phishingScenarios[currentIndex].id}
                  scenario={phishingScenarios[currentIndex]}
                  onAnswer={handleAnswer}
                />
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
