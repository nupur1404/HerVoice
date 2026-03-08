import { motion } from 'framer-motion'
import { recommendStories } from '../utils/aiHelpers'

export default function AIRecommendations({ currentStory, allStories, onStoryClick }) {
  const recommendations = recommendStories(currentStory, allStories, 3)

  if (recommendations.length === 0) return null

  return (
    <div className="border-t border-white/20 pt-6 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🤖</span>
        <h3 className="text-white font-semibold text-lg">
          AI Recommended Stories
        </h3>
      </div>

      <div className="space-y-3">
        {recommendations.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onStoryClick(story)}
            className="p-4 bg-white/10 hover:bg-white/20 rounded-xl cursor-pointer transition-all group"
          >
            <h4 className="text-white font-medium group-hover:text-gold-300 transition-colors mb-1">
              {story.title}
            </h4>
            <p className="text-white/70 text-sm mb-2 line-clamp-2">
              {story.snippet}
            </p>
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span>by {story.author}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3 text-pink-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                {story.likes}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
