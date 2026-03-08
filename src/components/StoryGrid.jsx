import { motion } from 'framer-motion'
import StoryCard from './StoryCard'

export default function StoryGrid({ stories, onStoryClick }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center"
      >
        <h2 className="text-4xl font-display font-bold text-white mb-4">
          Stories of Strength
        </h2>
        <p className="text-white/80 text-lg">
          {stories.length} {stories.length === 1 ? 'story' : 'stories'} shared by amazing women
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story, index) => (
          <StoryCard
            key={story.id}
            story={story}
            index={index}
            onClick={() => onStoryClick(story)}
          />
        ))}
      </div>

      {stories.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20"
        >
          <div className="mb-6">
            <span className="text-6xl">🔍</span>
          </div>
          <p className="text-white/60 text-xl mb-2">No stories found</p>
          <p className="text-white/40 text-sm">Try adjusting your search or filters</p>
        </motion.div>
      )}
    </div>
  )
}
