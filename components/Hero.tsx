"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Shield, 
  AlertTriangle, 
  Users, 
  TrendingUp,
  ChevronRight,
  Sparkles,
  Lock,
  Eye
} from 'lucide-react'

// Data statistik cyber security Indonesia
const stats = [
  { 
    icon: AlertTriangle, 
    value: '3.8 Juta', 
    label: 'Serangan Phishing/Tahun',
    color: 'from-red-500 to-orange-500'
  },
  { 
    icon: Users, 
    value: '3.180 Ribu', 
    label: 'Kasus Phishing di Indonesia',
    color: 'from-[#2563EB] to-[#22D3EE]'
  },
  { 
    icon: TrendingUp, 
    value: '65%', 
    label: 'Masyarakat Indonesia Menerima Upaya Scam Setiap Minggu',
    color: 'from-purple-500 to-pink-500'
  },
]

// Tipe untuk partikel
interface Particle {
  id: number
  left: number
  top: number
  xOffset: number
  duration: number
  delay: number
}

// Floating particles untuk background effect
function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Generate particles hanya di client-side untuk menghindari hydration mismatch
    const generatedParticles = [...Array(30)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      xOffset: Math.random() * 20 - 10,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2,
    }))
    setParticles(generatedParticles)
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full bg-[#22D3EE]"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, particle.xOffset, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}

// Animated cyber illustration
function CyberIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative w-full max-w-lg mx-auto"
    >
      {/* Main shield */}
      <motion.div
        animate={{ 
          y: [0, -10, 0],
          rotateY: [0, 5, 0, -5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* Outer glow rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#22D3EE]/30"
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.05, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#2563EB]/20"
          />
        </div>

        {/* Central shield icon */}
        <div className="relative flex items-center justify-center py-8 sm:py-12">
          <motion.div
            transition={{ 
              duration: 2, 
              repeat: Infinity 
            }}
            className="relative rounded-full"
          >
            {/* Logo Garuda Cyber Shield */}
            <Image
              src="/logo.png"
              alt="Garuda Cyber Shield"
              width={500}
              height={500}
              priority
              className="w-56 h-56 sm:w-72 sm:h-72 object-contain rounded-full"
            />

            {/* Lock indicator */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                delay: 1, 
                type: "spring" 
              }}
              className="absolute top-9 right-9 w-10 h-10 rounded-xl bg-[#07111F] border border-[#22D3EE]/50 flex items-center justify-center"
            >
              <Lock className="w-5 h-5 text-[#22D3EE]" />
            </motion.div>

            {/* Eye indicator */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                delay: 1.2, 
                type: "spring" 
              }}
              className="absolute bottom-9 left-9 w-10 h-10 rounded-xl bg-[#07111F] border border-[#2563EB]/50 flex items-center justify-center"
            >
              <Eye className="w-5 h-5 text-[#2563EB]" />
            </motion.div>
          </motion.div>
        </div>
        {/* Orbiting elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-56 h-56 sm:w-72 sm:h-72">
            {[0, 120, 240].map((rotation, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${rotation}deg) translateX(110px) translateY(-50%)`,
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Data lines animation */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-[#22D3EE]/50 to-transparent"
            style={{
              width: '100%',
              top: `${20 + i * 15}%`,
              left: 0,
            }}
            animate={{
              opacity: [0, 0.5, 0],
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function Hero() {
  // Smooth scroll ke section
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-animated cyber-grid"
    >
      {/* Floating particles background */}
      <FloatingParticles />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07111F]/50 to-[#07111F] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#22D3EE]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 text-balance"
            >
              <span className="text-white">Lindungi Diri dari </span>
              <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#2563EB] bg-clip-text text-transparent text-glow-cyan">
                Ancaman Phishing
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-[#94A3B8] mb-8 max-w-xl mx-auto lg:mx-0 text-pretty"
            >
              Pelajari cara mengenali dan menghindari penipuan online dengan 
              simulasi interaktif dan AI assistant yang ramah untuk semua kalangan.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('#simulation')}
                className="cyber-button text-base sm:text-lg px-8 py-4"
              >
                <span className="flex items-center justify-center gap-2">
                  Mulai Edukasi
                  <ChevronRight className="w-5 h-5" />
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: 'rgba(34, 211, 238, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('#chatbot')}
                className="px-8 py-4 rounded-xl border border-[#22D3EE]/30 text-[#22D3EE] font-semibold transition-all"
              >
                <span className="flex items-center justify-center gap-2">
                  Tanya AI Assistant
                  <Sparkles className="w-5 h-5" />
                </span>
              </motion.button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 pt-8 border-t border-[#22D3EE]/10"
            >
            </motion.div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <CyberIllustration />
          </motion.div>
        </div>

        {/* Statistics section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 sm:mt-24"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="hologram-card rounded-2xl p-6 text-center"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} mb-4`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  {stat.value}
                </h3>
                <p className="text-sm text-[#94A3B8]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-[#22D3EE]/30 flex justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5], y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
