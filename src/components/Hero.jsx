import { motion } from 'framer-motion'
import heroImg from "../assets/Hero.png"   // put your image inside assets

export default function Hero({ onShareStory }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">

      {/* Background Image */}
      <img
        src={heroImg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />

      {/* Optional overlay for better text visibility */}
      <div className="absolute inset-0 bg-pink-500/20"></div>


      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-5 text-white z-20">
        
        <div className="flex items-center gap-2 font-bold text-xl">
          🌸 <span>HerVoice</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-lg">
          <a href="#about" className="hover:text-white/70 transition">About</a>
          <a href="#stories" className="hover:text-white/70 transition">Stories</a>
          <a href="#career" className="hover:text-white/70 transition">Career</a>
        </div>

        <button
          onClick={onShareStory}
          className="bg-white text-pink-600 px-5 py-2 rounded-full font-semibold hover:bg-pink-500 hover:text-white transition"
        >
          Share Story
        </button>
      </nav>


      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          className="absolute w-96 h-96 bg-pink-300 rounded-full opacity-20 blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          style={{ top: '10%', left: '10%' }}
        />
      </div>


      {/* Main Content */}
      <div className="relative z-20 text-center max-w-5xl mx-auto">

        <span className="text-6xl">✨</span>

        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
          Her Voice Matters
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-4">
          Stories of strength, courage, and resilience.
        </p>

        <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
          Every woman has a story worth sharing. A journey of resilience,
          innovation, courage, and triumph.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          
          <button
            onClick={onShareStory}
            className="px-8 py-4 bg-white text-pink-600 rounded-full font-semibold text-lg hover:bg-pink-500 hover:text-white transition transform hover:scale-105 shadow-xl"
          >
            Share Your Story
          </button>

          <button
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="px-8 py-4 bg-white/20 backdrop-blur-md text-white rounded-full font-semibold text-lg hover:bg-white/30 transition transform hover:scale-105"
          >
            Explore Stories
          </button>

        </div>
      </div>


      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/70 text-sm flex flex-col items-center gap-2 z-20">
        <span>Scroll to explore</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

    </div>
  )
}