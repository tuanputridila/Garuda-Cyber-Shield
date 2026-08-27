"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Shield, 
  Mail, 
  Phone, 
  MapPin,
  Instagram,
} from 'lucide-react'

import { FaTiktok } from 'react-icons/fa'

// Links untuk footer
const footerLinks = {
  platform: [
    { name: 'Simulasi Phishing', href: '#simulation' },
    { name: 'Materi Edukasi', href: '#education' },
    { name: 'Quiz Interaktif', href: '#quiz' },
    { name: 'AI Assistant', href: '#chatbot' },
  ],
}

const socialLinks = [
  { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@garudacybershield?is_from_webapp=1&sender_device=pc' },
  { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/garudacybershield' },
]
export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="relative pt-16 sm:pt-24 pb-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE]/50 to-transparent" />
      
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8 mb-12">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] p-2.5 glow-cyan">
                <Shield className="w-full h-full text-white" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-white">
                  Garuda<span className="text-[#22D3EE]">Cyber</span>
                </h3>
                <p className="text-xs text-[#94A3B8] tracking-wider">Shield</p>
              </div>
            </Link>
            <p className="text-sm text-[#94A3B8] mb-6 leading-relaxed">
              Belajar aman di dunia digital bersama PKK Kelurahan Limo. 
              Kenali phishing, cegah penipuan online, dan lindungi diri serta keluarga.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a href="mailto:info.garudacybershield@gmail.com" className="flex items-center gap-3 text-sm text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                <Mail className="w-4 h-4" />
                info.garudacybershield@gmail.com
              </a>
              <div className="flex items-start gap-3 text-sm text-[#94A3B8]">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Kelurahan Limo, Depok, Jawa Barat 16515</span>
              </div>
            </div>
          </motion.div>

          {/* Platform links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-1"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl glass border border-[#22D3EE]/20 flex items-center justify-center text-[#94A3B8] hover:text-[#22D3EE] hover:border-[#22D3EE]/50 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 p-4 rounded-xl glass border border-yellow-500/20 bg-yellow-500/5"
        >
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            <span className="text-yellow-400 font-semibold">⚠️ Disclaimer: </span>
            Platform ini dibuat untuk tujuan edukasi keamanan siber. Simulasi phishing yang 
            ditampilkan adalah contoh untuk pembelajaran dan tidak bermaksud untuk melakukan 
            aktivitas ilegal. Selalu berhati-hati dan laporkan aktivitas mencurigakan ke pihak berwenang.
          </p>
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#22D3EE]/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#94A3B8] text-center sm:text-left">
              © {currentYear} GarudaCyberShield. All rights reserved.
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#22D3EE]/10 rounded-full blur-3xl pointer-events-none" />
      </div>
    </footer>
  )
}