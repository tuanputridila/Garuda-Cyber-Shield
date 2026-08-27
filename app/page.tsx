import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import PhishingSimulation from '@/components/PhishingSimulation'
import EducationCard from '@/components/EducationCard'
import QuizSection from '@/components/QuizSection'
import Chatbot from '@/components/Chatbot'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#07111F]">
      {/* Global background effects */}
      <div className="fixed inset-0 cyber-grid opacity-30 pointer-events-none z-0" />
      
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Phishing Simulation */}
      <PhishingSimulation />
      
      {/* Education Cards */}
      <EducationCard />
      
      {/* Quiz Section */}
      <QuizSection />
      
      {/* AI Chatbot */}
      <Chatbot />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
