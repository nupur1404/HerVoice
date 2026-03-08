import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { categories } from '../data/stories'
import { generateSnippet } from '../utils/aiHelpers'
import AIWritingAssistant from './AIWritingAssistant'

export default function SubmitStoryModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'career',
    snippet: '',
    content: ''
  })
  const [showAIAssistant, setShowAIAssistant] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.title && formData.author && formData.content) {
      onSubmit(formData)
      setFormData({ title: '', author: '', category: 'career', snippet: '', content: '' })
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleAutoGenerateSnippet = () => {
    if (formData.content) {
      const snippet = generateSnippet(formData.content, 100)
      setFormData({ ...formData, snippet })
    }
  }

  const handleSelectPrompt = (prompt) => {
    setFormData({ ...formData, content: formData.content + (formData.content ? '\n\n' : '') + prompt })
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

          <h2 className="text-4xl font-display font-bold text-white mb-2">
            Share Your Story
          </h2>
          <p className="text-white/70 mb-8">
            Your voice matters. Inspire others with your journey.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-white font-medium mb-2">Story Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                maxLength={80}
                placeholder="e.g., Breaking Barriers in Tech"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
              />
              <p className="text-white/40 text-sm mt-1">{formData.title.length}/80</p>
            </div>

            {/* Author */}
            <div>
              <label className="block text-white font-medium mb-2">Your Name *</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                placeholder="or use 'Anonymous'"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-white font-medium mb-2">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
              >
                {categories.filter(cat => cat.value !== 'all').map(cat => (
                  <option key={cat.value} value={cat.value} className="bg-pink-500">
                    {cat.icon} {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Snippet */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-white font-medium">Short Summary</label>
                <button
                  type="button"
                  onClick={handleAutoGenerateSnippet}
                  disabled={!formData.content}
                  className="text-xs px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  <span>🤖</span>
                  <span>AI Generate</span>
                </button>
              </div>
              <input
                type="text"
                name="snippet"
                value={formData.snippet}
                onChange={handleChange}
                placeholder="A brief teaser (or let AI generate it)"
                maxLength={100}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
              />
              <p className="text-white/40 text-sm mt-1">{formData.snippet.length}/100</p>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-white font-medium">Your Story *</label>
                <button
                  type="button"
                  onClick={() => setShowAIAssistant(true)}
                  className="text-xs px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:shadow-lg transition-all flex items-center gap-1"
                >
                  <span>🤖</span>
                  <span>AI Help</span>
                </button>
              </div>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                rows={6}
                minLength={50}
                maxLength={1000}
                placeholder="Share your journey, challenges, and triumphs... (Click AI Help for prompts!)"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent resize-none"
              />
              <div className="flex justify-between items-center mt-1">
                <p className={`text-sm ${formData.content.length < 50 ? 'text-red-300' : 'text-white/40'}`}>
                  {formData.content.length < 50 ? `${50 - formData.content.length} more characters needed` : 'Looks good!'}
                </p>
                <p className="text-white/40 text-sm">{formData.content.length}/1000</p>
              </div>
            </div>

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all"
            >
              Share My Story
            </motion.button>
          </form>
        </motion.div>
      </motion.div>

      {showAIAssistant && (
        <AIWritingAssistant
          category={formData.category}
          content={formData.content}
          onSelectPrompt={handleSelectPrompt}
          onClose={() => setShowAIAssistant(false)}
        />
      )}
    </AnimatePresence>
  )
}
