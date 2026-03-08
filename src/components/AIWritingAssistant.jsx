import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { getWritingPrompts, getStorySuggestions } from '../utils/aiHelpers'

export default function AIWritingAssistant({ category, content, onSelectPrompt, onClose }) {
  const [activeTab, setActiveTab] = useState('prompts')
  const prompts = getWritingPrompts(category)
  const suggestions = getStorySuggestions(content)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🤖</span>
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  AI Writing Assistant
                </h2>
                <p className="text-white/70 text-sm">Get help crafting your story</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('prompts')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'prompts'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              💭 Writing Prompts
            </button>
            <button
              onClick={() => setActiveTab('suggestions')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'suggestions'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              ✨ AI Suggestions
            </button>
          </div>

          {/* Content */}
          {activeTab === 'prompts' && (
            <div className="space-y-3">
              <p className="text-white/80 mb-4">
                Choose a prompt to help you get started:
              </p>
              {prompts.map((prompt, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    onSelectPrompt(prompt)
                    onClose()
                  }}
                  className="w-full text-left p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <p className="text-white group-hover:text-gold-300 transition-colors">
                      {prompt}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          )}

          {activeTab === 'suggestions' && (
            <div className="space-y-4">
              {suggestions.length > 0 ? (
                <>
                  <p className="text-white/80 mb-4">
                    Here's how to make your story even better:
                  </p>
                  {suggestions.map((suggestion, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-white/10 rounded-xl"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{suggestion.icon}</span>
                        <div>
                          <p className="text-white font-medium mb-1 capitalize">
                            {suggestion.type}
                          </p>
                          <p className="text-white/80 text-sm">
                            {suggestion.message}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </>
              ) : (
                <div className="text-center py-8">
                  <span className="text-6xl mb-4 block">🎉</span>
                  <p className="text-white text-lg font-medium mb-2">
                    Your story looks great!
                  </p>
                  <p className="text-white/70">
                    No suggestions at the moment. Keep writing!
                  </p>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
