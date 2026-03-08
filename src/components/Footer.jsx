import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative mt-20 py-12 px-4">
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          {/* Main message */}
          <div className="space-y-2">
            <h3 className="text-2xl font-display font-bold text-white">
              Voices Rising
            </h3>
            <p className="text-white/70 max-w-2xl mx-auto">
              Celebrating women's stories, one voice at a time
            </p>
          </div>

          {/* Made with love */}
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-2 text-white/80"
          >
            <span>Made with</span>
            <motion.span
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="text-pink-400 text-xl"
            >
              ❤️
            </motion.span>
            <span>by</span>
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              Noopur
            </span>
          </motion.div>

          {/* Year and occasion */}
          <div className="text-white/50 text-sm">
            Women's Day 2026
          </div>

          {/* Decorative dots */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0 }}
              className="w-2 h-2 rounded-full bg-pink-400"
            />
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              className="w-2 h-2 rounded-full bg-purple-400"
            />
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              className="w-2 h-2 rounded-full bg-gold-400"
            />
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
