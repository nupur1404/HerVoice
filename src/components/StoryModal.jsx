import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { categories } from '../data/stories'
import { analyzeSentiment } from '../utils/aiHelpers'
import AIRecommendations from './AIRecommendations'

export default function StoryModal({ story, onClose, onLike, onReact, onBookmark, onShare, onComment, allStories, onRecommendationClick }) {
  const category = categories.find(cat => cat.value === story.category)
  const sentiment = analyzeSentiment(story.content)
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [selectedReaction, setSelectedReaction] = useState(null)
  const [showShareMenu, setShowShareMenu] = useState(false)

  const handleLike = (e) => {
    e.stopPropagation()
    setLiked(!liked)
    onLike && onLike(story.id)
  }

  const handleBookmark = (e) => {
    e.stopPropagation()
    setBookmarked(!bookmarked)
    onBookmark && onBookmark(story.id)
  }

  const handleReaction = (reactionType) => {
    setSelectedReaction(selectedReaction === reactionType ? null : reactionType)
    onReact && onReact(story.id, reactionType)
  }

  const handleShare = (platform) => {
    onShare && onShare(story.id, platform)
    setShowShareMenu(false)
  }

  const handlePostComment = () => {
    if (newComment.trim()) {
      onComment && onComment(story.id, newComment.trim())
      setNewComment('')
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Category badge & AI Sentiment */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="px-4 py-2 bg-white/20 rounded-full text-white font-medium">
                {category?.icon} {category?.label}
              </span>
              <span className={`px-3 py-1 bg-gradient-to-r ${sentiment.color} text-white rounded-full text-sm font-medium flex items-center gap-1`}>
                <span>🤖</span>
                <span>{sentiment.emoji}</span>
                <span className="capitalize">{sentiment.mood}</span>
              </span>
            </div>
            <span className="text-white/60">{story.date}</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl font-display font-bold text-white mb-4">
            {story.title}
          </h2>

          {/* Author */}
          <p className="text-white/80 mb-6">
            by <span className="font-semibold text-gold-300">{story.author}</span>
          </p>

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-6">
            <p className="text-white/90 text-lg leading-relaxed whitespace-pre-line">
              {story.content}
            </p>
          </div>

          {/* Engagement Section */}
          <div className="border-t border-white/20 pt-6 space-y-4">
            {/* Stats */}
            <div className="flex items-center justify-between text-white/70 text-sm">
              <div className="flex items-center gap-4">
                <span>{story.likes + (liked ? 1 : 0)} likes</span>
                <span>{story.views} views</span>
                <span>{story.comments?.length || 0} comments</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLike}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
                  liked
                    ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <svg className="w-5 h-5" fill={liked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>Like</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowComments(!showComments)}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-full hover:bg-white/20 font-medium transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>Comment</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBookmark}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
                  bookmarked
                    ? 'bg-gradient-to-r from-gold-500 to-yellow-500 text-white'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <svg className="w-5 h-5" fill={bookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                <span>Save</span>
              </motion.button>

              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-full hover:bg-white/20 font-medium transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span>Share</span>
                </motion.button>

                {showShareMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full mt-2 left-0 glass rounded-xl p-3 space-y-2 min-w-[150px] z-10"
                  >
                    <button onClick={() => handleShare('whatsapp')} className="w-full text-left px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-colors">
                      WhatsApp
                    </button>
                    <button onClick={() => handleShare('twitter')} className="w-full text-left px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-colors">
                      Twitter
                    </button>
                    <button onClick={() => handleShare('copy')} className="w-full text-left px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-colors">
                      Copy Link
                    </button>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Reactions */}
            <div className="border-t border-white/20 pt-4">
              <p className="text-white/70 text-sm mb-3">React to this story:</p>
              <div className="flex gap-3 flex-wrap">
                {Object.entries(story.reactions || {}).map(([type, count]) => (
                  <motion.button
                    key={type}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleReaction(type)}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${
                      selectedReaction === type
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {type === 'inspiring' && '🌟'} {type === 'empowering' && '💪'} {type === 'brave' && '🦁'}
                    <span className="ml-2 capitalize">{type}</span>
                    <span className="ml-2 text-xs opacity-70">{count + (selectedReaction === type ? 1 : 0)}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            {showComments && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-white/20 pt-4 space-y-4"
              >
                <h3 className="text-white font-semibold text-lg">Comments</h3>

                {/* Comment Input */}
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePostComment}
                    disabled={!newComment.trim()}
                    className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Post
                  </motion.button>
                </div>

                {/* Comments List */}
                {story.comments && story.comments.length > 0 ? (
                  <div className="space-y-3">
                    {story.comments.map((comment, idx) => (
                      <div key={idx} className="bg-white/5 rounded-xl p-3">
                        <p className="text-white/90 text-sm">{comment.text}</p>
                        <p className="text-white/50 text-xs mt-1">{comment.author}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/50 text-sm text-center py-4">Be the first to comment!</p>
                )}
              </motion.div>
            )}

            {/* AI Recommendations */}
            {allStories && (
              <AIRecommendations
                currentStory={story}
                allStories={allStories}
                onStoryClick={onRecommendationClick}
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
