"use client"

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Bot, 
  User, 
  Send, 
  Sparkles, 
  Loader2,
  AlertCircle,
  RefreshCw
} from 'lucide-react'

// Tipe untuk message
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

// Suggested questions untuk membantu user
const suggestedQuestions = [
  "Apa itu phishing?",
  "Bagaimana cara mengenali email phishing?",
  "Apa yang harus dilakukan jika terkena phishing?",
  "Bagaimana cara melindungi data pribadi?",
]

// Komponen bubble chat untuk user dan AI
function ChatBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user'
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${
        isUser 
          ? 'bg-gradient-to-br from-[#2563EB] to-[#22D3EE]' 
          : 'bg-[#0F1D32] border border-[#22D3EE]/30'
      }`}>
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-[#22D3EE]" />
        )}
      </div>

      {/* Message bubble */}
      <div className={`max-w-[80%] ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block px-4 py-3 rounded-2xl ${
          isUser
            ? 'bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white rounded-br-md'
            : 'glass text-[#F8FAFC] rounded-bl-md'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
        <p className="text-xs text-[#94A3B8] mt-1 px-1">
          {message.timestamp.toLocaleTimeString('id-ID', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </motion.div>
  )
}

// Typing indicator saat AI sedang mengetik
function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex gap-3"
    >
      <div className="w-8 h-8 rounded-xl bg-[#0F1D32] border border-[#22D3EE]/30 flex items-center justify-center">
        <Bot className="w-4 h-4 text-[#22D3EE]" />
      </div>
      <div className="glass px-4 py-3 rounded-2xl rounded-bl-md">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -6, 0],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{ 
                duration: 0.6, 
                repeat: Infinity, 
                delay: i * 0.15 
              }}
              className="w-2 h-2 rounded-full bg-[#22D3EE]"
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Halo! Saya adalah AI Assistant Garuda Cyber Shield. 🛡️\n\nSaya siap membantu Anda memahami tentang phishing dan keamanan digital. Silakan tanyakan apa saja!',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sectionEndRef = useRef<HTMLDivElement>(null)
  const sectionInputRef = useRef<HTMLInputElement>(null)

  // Auto scroll ke message terbaru
  useEffect(() => {
    sectionEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Fungsi untuk mengirim pesan ke API
  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText.trim(),
          history: messages.map(m => ({
            role: m.role,
            content: m.content
          }))
        }),
      })

      if (!response.ok) {
        throw new Error('Gagal mendapatkan respons dari AI')
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (err) {
      console.error('[v0] Error sending message:', err)
      setError('Maaf, terjadi kesalahan. Silakan coba lagi.')

      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Maaf, saya sedang mengalami gangguan teknis. Silakan coba lagi dalam beberapa saat. Sementara itu, Anda dapat menjelajahi materi edukasi dan simulasi phishing di website ini.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, fallbackMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <section id="chatbot" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
              Tanya <span className="text-[#22D3EE]">AI Assistant</span>
            </h2>
            <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto text-pretty">
              Punya pertanyaan tentang phishing dan keamanan digital? 
              AI kami siap membantu dengan jawaban yang mudah dipahami.
            </p>
          </motion.div>

          {/* Chat container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="hologram-card rounded-3xl overflow-hidden"
          >
            {/* Chat header */}
            <div className="px-6 py-4 border-b border-[#22D3EE]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Garuda AI</h3>
                  <p className="text-xs text-[#22D3EE] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              {error && (
                <button 
                  onClick={() => setError(null)}
                  className="text-[#EF4444] hover:text-red-400 transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Messages container */}
            <div className="h-[400px] overflow-y-auto p-6 space-y-6">
              {messages.map((message) => (
                <ChatBubble key={message.id} message={message} />
              ))}
              
              {isLoading && <TypingIndicator />}
              
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30"
                >
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <p className="text-sm text-red-400">{error}</p>
                </motion.div>
              )}
              
              <div ref={sectionEndRef} />
            </div>

            {/* Suggested questions */}
            {messages.length <= 2 && (
              <div className="px-6 pb-4">
                <p className="text-xs text-[#94A3B8] mb-2">Coba tanyakan:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => sendMessage(question)}
                      className="px-3 py-1.5 text-xs rounded-full glass hover:bg-[#22D3EE]/10 text-[#22D3EE] transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input form */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-[#22D3EE]/10">
              <div className="flex gap-3">
                <input
                  ref={sectionInputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ketik pertanyaan Anda..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 rounded-xl glass border border-[#22D3EE]/20 bg-transparent text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#22D3EE]/50 transition-colors disabled:opacity-50"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </motion.button>
              </div>
            </form>
        </motion.div>
      </div>
    </section>
  )
}