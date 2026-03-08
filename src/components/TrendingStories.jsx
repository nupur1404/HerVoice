import { motion } from 'framer-motion'

export default function TrendingStories({ stories, onStoryClick }) {
  // Sort by likes and take top 3
  const trending = [...stories]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
          <span>🔥</span>
          Trending Stories
        </h2>
        <p className="text-white/70">Most loved stories by our community</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trending.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            onClick={() => onStoryClick(story)}
            className="relative glass rounded-2xl p-6 cursor-pointer hover:bg-white/20 transition-all group"
          >
            {/* Rank Badge */}
            <div className="absolute -top-3 -left-3 w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {index + 1}
            </div>

            <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-gold-300 transition-colors pr-8">
              {story.title}
            </h3>

            <p className="text-white/70 text-sm mb-4 line-clamp-2">
              {story.snippet}
            </p>

            <div className="flex items-center justify-between text-xs text-white/60">
              <span>by {story.author}</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-pink-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  {story.likes}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {story.views}
                </span>
              </div>
            </div>

            {/* Sparkle effect */}
            <motion.div
              className="absolute -bottom-1 -right-1 w-6 h-6 bg-gold-400 rounded-full opacity-0 group-hover:opacity-100 blur-lg"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
