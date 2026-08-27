"use client"

import { motion } from 'framer-motion'
import { 
  Shield, 
  Lock, 
  Eye, 
  AlertTriangle, 
  Smartphone,
  Mail,
  CreditCard,
  Key,
  ChevronRight
} from 'lucide-react'

// Data edukasi phishing
const educationTopics = [
  {
    id: '1',
    icon: Mail,
    title: 'Mengenali Email Phishing',
    description: 'Pelajari ciri-ciri email palsu yang mencoba mencuri data Anda.',
    tips: [
      'Periksa alamat email pengirim dengan teliti',
      'Waspadai email dengan ancaman atau urgensi palsu',
      'Jangan klik link mencurigakan dalam email',
      'Perhatikan kesalahan ejaan dan tata bahasa'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: '2',
    icon: Smartphone,
    title: 'Bahaya SMS & WhatsApp Scam',
    description: 'Kenali modus penipuan melalui pesan singkat dan WhatsApp.',
    tips: [
      'Jangan percaya pesan hadiah dari nomor tidak dikenal',
      'Verifikasi langsung ke perusahaan resmi',
      'Jangan bagikan kode OTP kepada siapapun',
      'Blokir dan laporkan nomor mencurigakan'
    ],
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: '3',
    icon: Lock,
    title: 'Melindungi Password',
    description: 'Tips membuat dan menjaga keamanan password Anda.',
    tips: [
      'Gunakan password minimal 12 karakter',
      'Kombinasikan huruf, angka, dan simbol',
      'Jangan gunakan password yang sama untuk semua akun',
      'Aktifkan autentikasi dua faktor (2FA)'
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: '4',
    icon: CreditCard,
    title: 'Keamanan Transaksi Online',
    description: 'Cara aman bertransaksi dan melindungi data finansial.',
    tips: [
      'Pastikan website menggunakan HTTPS',
      'Jangan simpan data kartu di website tidak terpercaya',
      'Gunakan virtual account atau e-wallet',
      'Aktifkan notifikasi transaksi'
    ],
    color: 'from-orange-500 to-red-500'
  },
  {
    id: '5',
    icon: Key,
    title: 'Menjaga Keamanan OTP',
    description: 'Pentingnya menjaga kerahasiaan kode OTP.',
    tips: [
      'OTP bersifat rahasia dan sekali pakai',
      'Bank/perusahaan resmi tidak pernah minta OTP',
      'Jangan screenshot OTP ke orang lain',
      'Segera hapus SMS OTP setelah digunakan'
    ],
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: '6',
    icon: Eye,
    title: 'Mengenali Link Palsu',
    description: 'Cara membedakan link asli dan palsu.',
    tips: [
      'Perhatikan domain website dengan teliti',
      'Waspadai domain yang mirip (typosquatting)',
      'Hover link sebelum mengklik',
      'Ketik URL manual daripada klik link'
    ],
    color: 'from-yellow-500 to-orange-500'
  },
]

// Warning facts untuk banner
const warningFacts = [
  '⚠️ 1 dari 4 orang Indonesia pernah menjadi korban phishing',
  '🔒 93% serangan cyber dimulai dari email phishing',
  '📱 Penipuan via WhatsApp meningkat 300% di 2025',
  '💳 Kerugian akibat penipuan online mencapai Rp 5 Triliun/tahun',
]

export default function EducationCard() {
  return (
    <section id="education" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#22D3EE]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Warning banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 overflow-hidden"
        >
          <div className="glass rounded-2xl p-4 border border-[#EF4444]/30 bg-[#EF4444]/5">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-[#EF4444] warning-pulse" />
              <span className="text-sm font-semibold text-[#EF4444]">Peringatan Keamanan</span>
            </div>
            <div className="relative overflow-hidden">
              <motion.div
                animate={{ x: ['0%', '-100%'] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="flex whitespace-nowrap gap-12"
              >
                {[...warningFacts, ...warningFacts].map((fact, i) => (
                  <span key={i} className="text-sm text-[#94A3B8]">{fact}</span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            Pelajari <span className="text-[#22D3EE]">Keamanan Digital</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto text-pretty">
            Tingkatkan kesadaran keamanan digital Anda dengan materi edukasi 
            yang mudah dipahami untuk semua kalangan.
          </p>
        </motion.div>

        {/* Education cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {educationTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="hologram-card rounded-2xl p-6 h-full flex flex-col">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${topic.color} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                  <topic.icon className="w-full h-full text-white" />
                </div>

                {/* Title & description */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#22D3EE] transition-colors">
                  {topic.title}
                </h3>
                <p className="text-sm text-[#94A3B8] mb-4">
                  {topic.description}
                </p>

                {/* Tips list */}
                <ul className="space-y-2 mt-auto">
                  {topic.tips.map((tip, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="flex items-start gap-2 text-sm text-[#F8FAFC]"
                    >
                      <ChevronRight className="w-4 h-4 text-[#22D3EE] flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Hover glow effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${topic.color} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini cyber dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="hologram-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">Cyber Security Dashboard</h3>
                <p className="text-xs text-[#94A3B8]">Status keamanan real-time</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Threat level */}
              <div className="glass rounded-xl p-4">
                <p className="text-xs text-[#94A3B8] mb-1">Threat Level</p>
                <p className="text-2xl font-bold text-yellow-400">MEDIUM</p>
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div 
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${
                        i <= 3 ? 'bg-yellow-400' : 'bg-[#1E293B]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Phishing blocked */}
              <div className="glass rounded-xl p-4">
                <p className="text-xs text-[#94A3B8] mb-1">Phishing Blocked</p>
                <p className="text-2xl font-bold text-green-400">12,847</p>
                <p className="text-xs text-green-400 mt-2">↑ 23% dari kemarin</p>
              </div>

              {/* Active users */}
              <div className="glass rounded-xl p-4">
                <p className="text-xs text-[#94A3B8] mb-1">Users Protected</p>
                <p className="text-2xl font-bold text-[#22D3EE]">5,420</p>
                <p className="text-xs text-[#22D3EE] mt-2">Online sekarang</p>
              </div>

              {/* Security score */}
              <div className="glass rounded-xl p-4">
                <p className="text-xs text-[#94A3B8] mb-1">Security Score</p>
                <p className="text-2xl font-bold text-white">94<span className="text-sm text-[#94A3B8]">/100</span></p>
                <p className="text-xs text-green-400 mt-2">Excellent</p>
              </div>
            </div>

            {/* Animated scan line */}
            {/* Animated scan line */}
              <div className="relative mt-6 h-1 bg-[#1E293B] rounded-full overflow-hidden">
                <motion.div
                  animate={{ left: ['-33.33%', '100%'] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent"
                />
              </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
