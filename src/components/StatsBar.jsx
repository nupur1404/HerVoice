import { motion } from 'framer-motion'
import { categories } from '../data/stories'

export default function StatsBar({ stories }) {
  const getCount = (category) => {
    if (category === 'all') return stories.length
    return stories.filter(s => s.category === category).count
  }

  const stats = categories.map(cat => ({
    ...cat,
    count: cat.value === 'all'
      ? stories.length
      : stories.filter(s => s.category === cat.value).length
  }))

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.value}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl p-6 text-center hover:bg-white/15 transition-all"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-3xl font-bold text-white mb-1">{stat.count}</div>
            <div className="text-white/70 text-sm font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
