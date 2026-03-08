import { motion } from 'framer-motion'
import { categories } from '../data/stories'
import { analyzeSentiment } from '../utils/aiHelpers'

export default function StoryCard({ story, index, onClick }) {
  const category = categories.find(cat => cat.value === story.category)
  const sentiment = analyzeSentiment(story.content)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={onClick}
      className="glass rounded-2xl p-6 cursor-pointer bg-white/10 hover:bg-pink-200/20 border border-pink-200/20 backdrop-blur-md transition-all duration-300 group relative"
    >
      {/* Category badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">

          <span className="px-3 py-1 bg-pink-200/30 rounded-full text-white text-sm font-medium">
            {category?.icon} {category?.label}
          </span>

          {/* AI Sentiment Badge */}
          <span className={`px-3 py-1 bg-gradient-to-r ${sentiment.color} rounded-full text-white text-xs font-medium flex items-center gap-1`}>
            <span>🤖</span>
            <span>{sentiment.emoji} {sentiment.mood}</span>
          </span>

        </div>

        <span className="text-white/60 text-sm">{story.date}</span>
      </div>


      {/* Title */}
      <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-pink-200 transition-colors">
        {story.title}
      </h3>


      {/* Author */}
      <p className="text-white/80 text-sm mb-3">
        by <span className="font-medium">{story.author}</span>
      </p>


      {/* Snippet */}
      <p className="text-white/70 mb-4 line-clamp-3">
        {story.snippet}
      </p>


      {/* Footer - Engagement Stats */}
      <div className="flex items-center justify-between pt-4 border-t border-pink-200/30">

        <div className="flex items-center gap-4">

          <div className="flex items-center gap-1 text-white/70">
            <svg className="w-4 h-4 text-pink-300" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>

            <span className="text-xs font-medium">{story.likes}</span>
          </div>


          <div className="flex items-center gap-1 text-white/70">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>

            <span className="text-xs font-medium">{story.views}</span>
          </div>

        </div>

        <span className="text-white/60 text-sm group-hover:text-pink-200 transition-colors">
          Read more →
        </span>

      </div>


      {/* Decorative element */}
      <motion.div
        className="absolute -top-2 -right-2 w-8 h-8 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 blur-xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

    </motion.div>
  )
}