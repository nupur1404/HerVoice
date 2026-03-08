import { motion } from 'framer-motion'
import { categories } from '../data/stories'

export default function FilterBar({ selectedCategory, onCategoryChange }) {
  return (
    <div className="sticky top-0 z-40 glass py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category, index) => (
            <motion.button
              key={category.value}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onCategoryChange(category.value)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.value
                  ? 'bg-white text-purple-700 shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.label}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
