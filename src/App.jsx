import { useState } from 'react'
import Hero from './components/Hero'
import StoryGrid from './components/StoryGrid'
import StoryModal from './components/StoryModal'
import SubmitStoryModal from './components/SubmitStoryModal'
import FilterBar from './components/FilterBar'
import SearchBar from './components/SearchBar'
import StatsBar from './components/StatsBar'
import TrendingStories from './components/TrendingStories'
import Footer from './components/Footer'
import Toast from './components/Toast'
import ScrollToTop from './components/ScrollToTop'
import { sampleStories } from './data/stories'

function App() {
  const [stories, setStories] = useState(sampleStories)
  const [selectedStory, setSelectedStory] = useState(null)
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [toast, setToast] = useState(null)

  // Filter by category
  let filteredStories = selectedCategory === 'all'
    ? stories
    : stories.filter(story => story.category === selectedCategory)

  // Search filter
  if (searchQuery) {
    filteredStories = filteredStories.filter(story =>
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.snippet.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Sort stories
  filteredStories = [...filteredStories].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date) - new Date(a.date)
    } else {
      return new Date(a.date) - new Date(b.date)
    }
  })

  const handleSubmitStory = (newStory) => {
    const story = {
      id: stories.length + 1,
      ...newStory,
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      views: 0,
      comments: [],
      reactions: { inspiring: 0, empowering: 0, brave: 0 }
    }
    setStories([story, ...stories])
    setShowSubmitModal(false)
    setToast({ message: 'Your story has been shared successfully!', type: 'success' })
  }

  const handleLike = (storyId) => {
    setStories(stories.map(story =>
      story.id === storyId
        ? { ...story, likes: story.likes + 1 }
        : story
    ))
    if (selectedStory?.id === storyId) {
      setSelectedStory({ ...selectedStory, likes: selectedStory.likes + 1 })
    }
    setToast({ message: 'Story liked!', type: 'success' })
  }

  const handleReact = (storyId, reactionType) => {
    setStories(stories.map(story =>
      story.id === storyId
        ? {
            ...story,
            reactions: {
              ...story.reactions,
              [reactionType]: story.reactions[reactionType] + 1
            }
          }
        : story
    ))
    if (selectedStory?.id === storyId) {
      setSelectedStory({
        ...selectedStory,
        reactions: {
          ...selectedStory.reactions,
          [reactionType]: selectedStory.reactions[reactionType] + 1
        }
      })
    }
    setToast({ message: `Reacted with ${reactionType}!`, type: 'success' })
  }

  const handleBookmark = (storyId) => {
    setToast({ message: 'Story bookmarked!', type: 'success' })
  }

  const handleShare = (storyId, platform) => {
    if (platform === 'copy') {
      navigator.clipboard.writeText(window.location.href)
      setToast({ message: 'Link copied to clipboard!', type: 'success' })
    } else {
      setToast({ message: `Shared on ${platform}!`, type: 'success' })
    }
  }

  const handleComment = (storyId, commentText) => {
    const newCommentObj = {
      text: commentText,
      author: 'Anonymous',
      date: new Date().toISOString()
    }
    setStories(stories.map(story =>
      story.id === storyId
        ? { ...story, comments: [...story.comments, newCommentObj] }
        : story
    ))
    if (selectedStory?.id === storyId) {
      setSelectedStory({
        ...selectedStory,
        comments: [...selectedStory.comments, newCommentObj]
      })
    }
    setToast({ message: 'Comment posted!', type: 'success' })
  }

  return (
    <div className="min-h-screen">
      <Hero onShareStory={() => setShowSubmitModal(true)} />
      <StatsBar stories={stories} />
      <TrendingStories stories={stories} onStoryClick={setSelectedStory} />
      <FilterBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <StoryGrid
        stories={filteredStories}
        onStoryClick={setSelectedStory}
      />

      {selectedStory && (
        <StoryModal
          story={selectedStory}
          onClose={() => setSelectedStory(null)}
          onLike={handleLike}
          onReact={handleReact}
          onBookmark={handleBookmark}
          onShare={handleShare}
          onComment={handleComment}
          allStories={stories}
          onRecommendationClick={(story) => {
            setSelectedStory(story)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      )}

      {showSubmitModal && (
        <SubmitStoryModal
          onClose={() => setShowSubmitModal(false)}
          onSubmit={handleSubmitStory}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
