"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Trophy, 
  CheckCircle, 
  XCircle, 
  ChevronRight,
  RotateCcw,
  Award,
  Target,
  Zap
} from 'lucide-react'

// Tipe untuk soal quiz
interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

// Data soal quiz
const quizQuestions: QuizQuestion[] = [
  {
    id: '1',
    question: 'Apa yang sebaiknya dilakukan jika menerima email yang meminta Anda memasukkan password?',
    options: [
      'Langsung masukkan password jika email terlihat resmi',
      'Abaikan dan hapus email tersebut',
      'Forward ke teman untuk minta pendapat',
      'Reply email untuk bertanya lebih lanjut'
    ],
    correctAnswer: 1,
    explanation: 'Perusahaan resmi tidak pernah meminta password melalui email. Abaikan dan hapus email mencurigakan seperti ini.'
  },
  {
    id: '2',
    question: 'Ciri-ciri link phishing adalah...',
    options: [
      'Menggunakan HTTPS',
      'Domain mirip tapi tidak sama dengan aslinya (mis: g00gle.com)',
      'URL pendek dan mudah diingat',
      'Memiliki logo perusahaan'
    ],
    correctAnswer: 1,
    explanation: 'Pelaku phishing sering menggunakan domain yang mirip dengan aslinya untuk menipu korban. Selalu periksa URL dengan teliti.'
  },
  {
    id: '3',
    question: 'Apa itu OTP (One-Time Password)?',
    options: [
      'Password yang bisa digunakan berulang kali',
      'Kode verifikasi sekali pakai yang dikirim ke HP/email',
      'Password untuk login ke semua akun',
      'Kode rahasia untuk transaksi besar saja'
    ],
    correctAnswer: 1,
    explanation: 'OTP adalah kode verifikasi sekali pakai yang berfungsi sebagai lapisan keamanan tambahan. Jangan pernah bagikan OTP ke siapapun.'
  },
  {
    id: '4',
    question: 'Jika ada yang menelepon mengaku dari bank dan meminta OTP, apa yang harus dilakukan?',
    options: [
      'Berikan OTP karena mereka dari bank',
      'Berikan sebagian OTP saja',
      'Tolak dan hubungi bank langsung via nomor resmi',
      'Minta mereka menelepon lagi besok'
    ],
    correctAnswer: 2,
    explanation: 'Bank TIDAK PERNAH meminta OTP via telepon. Ini adalah modus penipuan. Tolak dan laporkan ke bank melalui nomor resmi.'
  },
  {
    id: '5',
    question: 'Manakah yang merupakan password yang AMAN?',
    options: [
      '123456',
      'password123',
      'NamaKu2024!',
      'X9#kL2@mP4vQ8'
    ],
    correctAnswer: 3,
    explanation: 'Password yang aman harus acak, panjang (min 12 karakter), dan kombinasi huruf besar-kecil, angka, serta simbol.'
  },
  {
    id: '6',
    question: 'Apa yang dimaksud dengan phishing?',
    options: [
      'Teknik memancing ikan secara online',
      'Penipuan dengan menyamar untuk mencuri data pribadi',
      'Aplikasi untuk mencari informasi',
      'Jenis virus komputer'
    ],
    correctAnswer: 1,
    explanation: 'Phishing adalah teknik penipuan di mana pelaku menyamar sebagai pihak terpercaya untuk mencuri data sensitif seperti password dan data kartu.'
  },
  {
    id: '7',
    question: 'Tindakan yang benar saat menerima WhatsApp hadiah dari nomor tidak dikenal adalah...',
    options: [
      'Klaim hadiahnya sebelum kedaluwarsa',
      'Share ke grup keluarga agar mereka juga dapat',
      'Blokir nomor dan laporkan sebagai spam',
      'Balas untuk menanyakan detail hadiah'
    ],
    correctAnswer: 2,
    explanation: 'Pesan hadiah dari nomor tidak dikenal adalah modus penipuan. Blokir dan laporkan nomor tersebut.'
  },
  {
    id: '8',
    question: 'Mengapa autentikasi dua faktor (2FA) penting?',
    options: [
      'Membuat login lebih cepat',
      'Menambah lapisan keamanan ekstra selain password',
      'Menggantikan kebutuhan password',
      'Hanya untuk akun bisnis'
    ],
    correctAnswer: 1,
    explanation: '2FA menambah lapisan keamanan sehingga meski password bocor, akun tetap aman karena butuh verifikasi tambahan.'
  },
]

export default function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const [answers, setAnswers] = useState<boolean[]>([])

  const handleSelectAnswer = (index: number) => {
    if (selectedAnswer !== null) return // Sudah dijawab
    
    setSelectedAnswer(index)
    const isCorrect = index === quizQuestions[currentQuestion].correctAnswer
    
    if (isCorrect) {
      setScore(prev => prev + 1)
    }
    
    setAnswers(prev => [...prev, isCorrect])
    setShowResult(true)
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setIsComplete(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setIsComplete(false)
    setShowIntro(true)
    setAnswers([])
  }

  const getScoreGrade = () => {
    const percentage = (score / quizQuestions.length) * 100
    if (percentage >= 90) return { grade: 'A+', text: 'Cyber Security Expert!', color: 'from-green-400 to-emerald-400' }
    if (percentage >= 80) return { grade: 'A', text: 'Sangat Baik!', color: 'from-blue-400 to-cyan-400' }
    if (percentage >= 70) return { grade: 'B', text: 'Baik!', color: 'from-cyan-400 to-teal-400' }
    if (percentage >= 60) return { grade: 'C', text: 'Cukup', color: 'from-yellow-400 to-orange-400' }
    return { grade: 'D', text: 'Perlu Belajar Lagi', color: 'from-orange-400 to-red-400' }
  }

  const progress = ((currentQuestion + (showResult ? 1 : 0)) / quizQuestions.length) * 100

  return (
    <section id="quiz" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      
      <div className="max-w-3xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            Quiz <span className="text-[#22D3EE]">Cyber Security</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto text-pretty">
            Uji pemahaman Anda tentang keamanan digital dengan quiz interaktif ini.
          </p>
        </motion.div>

        {/* Quiz content */}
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
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center"
              >
                <Zap className="w-10 h-10 text-white" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Siap Menguji Pengetahuan Anda?
              </h3>
              <p className="text-[#94A3B8] mb-6 max-w-md mx-auto">
                Quiz ini berisi {quizQuestions.length} pertanyaan seputar keamanan digital 
                dan cara melindungi diri dari ancaman cyber.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="glass rounded-xl p-4">
                  <p className="text-2xl font-bold text-[#22D3EE]">{quizQuestions.length}</p>
                  <p className="text-xs text-[#94A3B8]">Pertanyaan</p>
                </div>
                <div className="glass rounded-xl p-4">
                  <p className="text-2xl font-bold text-green-400">10</p>
                  <p className="text-xs text-[#94A3B8]">Poin/Soal</p>
                </div>
                <div className="glass rounded-xl p-4">
                  <p className="text-2xl font-bold text-purple-400">∞</p>
                  <p className="text-xs text-[#94A3B8]">Waktu</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowIntro(false)}
                className="cyber-button text-lg px-8 py-4"
              >
                <span className="flex items-center gap-2">
                  Mulai Quiz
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
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center animate-pulse-glow"
              >
                <Trophy className="w-14 h-14 text-white" />
              </motion.div>

              <h3 className="text-3xl font-bold text-white mb-4">
                Quiz Selesai!
              </h3>

              {/* Grade badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className={`inline-block px-8 py-4 rounded-2xl bg-gradient-to-r ${getScoreGrade().color} mb-6`}
              >
                <p className="text-5xl font-bold text-white">{getScoreGrade().grade}</p>
                <p className="text-white/80 text-sm">{getScoreGrade().text}</p>
              </motion.div>

              {/* Score details */}
              <div className="glass rounded-2xl p-6 mb-8">
                <div className="flex justify-center gap-8">
                  <div>
                    <p className="text-4xl font-bold text-white">
                      {score}<span className="text-xl text-[#94A3B8]">/{quizQuestions.length}</span>
                    </p>
                    <p className="text-sm text-[#94A3B8]">Jawaban Benar</p>
                  </div>
                  <div className="w-px bg-[#22D3EE]/20" />
                  <div>
                    <p className="text-4xl font-bold text-[#22D3EE]">
                      {Math.round((score / quizQuestions.length) * 100)}%
                    </p>
                    <p className="text-sm text-[#94A3B8]">Akurasi</p>
                  </div>
                </div>

                {/* Answer indicators */}
                <div className="flex justify-center gap-1.5 mt-4 pt-4 border-t border-[#22D3EE]/10">
                  {answers.map((isCorrect, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        isCorrect ? 'bg-green-400' : 'bg-red-400'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetQuiz}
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
                    <Award className="w-5 h-5" />
                    Pelajari Materi
                  </span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Progress bar */}
              <div className="glass rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#94A3B8]">
                    Soal {currentQuestion + 1} dari {quizQuestions.length}
                  </span>
                  <span className="text-sm text-[#22D3EE]">
                    Skor: {score * 10} poin
                  </span>
                </div>
                <div className="h-2 bg-[#1E293B] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] rounded-full"
                  />
                </div>
              </div>

              {/* Question card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="hologram-card rounded-2xl overflow-hidden"
                >
                  {/* Question */}
                  <div className="p-6 border-b border-[#22D3EE]/10">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">{currentQuestion + 1}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-white leading-relaxed">
                        {quizQuestions[currentQuestion].question}
                      </h3>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="p-6 space-y-3">
                    {quizQuestions[currentQuestion].options.map((option, index) => {
                      const isSelected = selectedAnswer === index
                      const isCorrect = index === quizQuestions[currentQuestion].correctAnswer
                      const showCorrectness = showResult

                      return (
                        <motion.button
                          key={index}
                          whileHover={!showResult ? { scale: 1.01 } : {}}
                          whileTap={!showResult ? { scale: 0.99 } : {}}
                          onClick={() => handleSelectAnswer(index)}
                          disabled={showResult}
                          className={`w-full p-4 rounded-xl text-left transition-all flex items-center gap-3 ${
                            showCorrectness
                              ? isCorrect
                                ? 'bg-green-500/10 border-2 border-green-500'
                                : isSelected
                                ? 'bg-red-500/10 border-2 border-red-500'
                                : 'glass border border-transparent'
                              : isSelected
                              ? 'glass border-2 border-[#22D3EE]'
                              : 'glass border border-transparent hover:border-[#22D3EE]/50'
                          }`}
                        >
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                            showCorrectness && isCorrect
                              ? 'bg-green-500 text-white'
                              : showCorrectness && isSelected
                              ? 'bg-red-500 text-white'
                              : 'bg-[#1E293B] text-[#94A3B8]'
                          }`}>
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="flex-1 text-[#F8FAFC]">{option}</span>
                          {showCorrectness && isCorrect && (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          )}
                          {showCorrectness && isSelected && !isCorrect && (
                            <XCircle className="w-5 h-5 text-red-400" />
                          )}
                        </motion.button>
                      )
                    })}
                  </div>

                  {/* Explanation */}
                  <AnimatePresence>
                    {showResult && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-[#22D3EE]/10"
                      >
                        <div className="p-6">
                          <div className={`p-4 rounded-xl ${
                            selectedAnswer === quizQuestions[currentQuestion].correctAnswer
                              ? 'bg-green-500/10 border border-green-500/30'
                              : 'bg-blue-500/10 border border-blue-500/30'
                          }`}>
                            <p className="text-sm text-[#F8FAFC]">
                              <span className="font-semibold text-[#22D3EE]">Penjelasan: </span>
                              {quizQuestions[currentQuestion].explanation}
                            </p>
                          </div>

                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleNext}
                            className="cyber-button w-full mt-4"
                          >
                            <span className="flex items-center justify-center gap-2">
                              {currentQuestion < quizQuestions.length - 1 ? (
                                <>
                                  Soal Berikutnya
                                  <ChevronRight className="w-5 h-5" />
                                </>
                              ) : (
                                <>
                                  Lihat Hasil
                                  <Trophy className="w-5 h-5" />
                                </>
                              )}
                            </span>
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
