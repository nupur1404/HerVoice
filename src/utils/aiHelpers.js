// AI Helper Functions for Women's Day Platform

// Generate snippet from story content
export const generateSnippet = (content, maxLength = 100) => {
  if (!content || content.length <= maxLength) return content

  // Find the first sentence or meaningful chunk
  const sentences = content.match(/[^.!?]+[.!?]+/g) || []
  let snippet = sentences[0] || content.substring(0, maxLength)

  // Trim to max length if needed
  if (snippet.length > maxLength) {
    snippet = snippet.substring(0, maxLength).trim()
    // Find last complete word
    const lastSpace = snippet.lastIndexOf(' ')
    if (lastSpace > maxLength * 0.7) {
      snippet = snippet.substring(0, lastSpace)
    }
    snippet += '...'
  }

  return snippet.trim()
}

// Analyze sentiment/mood of story
export const analyzeSentiment = (text) => {
  const positiveWords = ['achieve', 'success', 'inspire', 'empower', 'triumph', 'overcome', 'courage', 'strength', 'proud', 'graduate', 'won', 'happy', 'dream', 'hope', 'believe', 'powerful', 'amazing', 'wonderful', 'beautiful', 'love']
  const challengeWords = ['struggle', 'difficult', 'hard', 'challenge', 'obstacle', 'barrier', 'fight', 'battle', 'poverty', 'discrimination', 'prejudice', 'stereotypes']
  const resilientWords = ['resilient', 'overcome', 'survived', 'persevere', 'determined', 'refused', 'kept going', 'never gave up', 'rising', 'bounce back']

  const lowerText = text.toLowerCase()

  const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length
  const challengeCount = challengeWords.filter(word => lowerText.includes(word)).length
  const resilientCount = resilientWords.filter(word => lowerText.includes(word)).length

  // Determine primary mood
  if (resilientCount >= 2) return { mood: 'resilient', emoji: '💪', color: 'from-orange-500 to-red-500' }
  if (positiveCount > challengeCount) return { mood: 'inspiring', emoji: '✨', color: 'from-yellow-500 to-gold-500' }
  if (challengeCount > positiveCount) return { mood: 'courageous', emoji: '🦁', color: 'from-purple-500 to-pink-500' }
  return { mood: 'empowering', emoji: '🌟', color: 'from-blue-500 to-purple-500' }
}

// Get writing prompts based on category
export const getWritingPrompts = (category) => {
  const prompts = {
    career: [
      "What was the turning point in your career journey?",
      "Describe a moment when you proved yourself in your field.",
      "What advice would you give to women starting in your industry?",
      "How did you overcome workplace challenges or discrimination?",
      "What does success mean to you in your career?"
    ],
    education: [
      "What inspired you to pursue education despite obstacles?",
      "Describe your most memorable learning experience.",
      "How has education transformed your life?",
      "What barriers did you break in your educational journey?",
      "How are you passing on knowledge to the next generation?"
    ],
    resilience: [
      "What moment tested your strength the most?",
      "How did you find courage during your darkest time?",
      "What helped you keep going when you wanted to give up?",
      "Who or what gave you strength during difficult times?",
      "What did you learn about yourself through adversity?"
    ],
    innovation: [
      "What problem did you see that others overlooked?",
      "How did your unique perspective lead to innovation?",
      "Describe the 'aha moment' behind your idea.",
      "What traditional practice did you modernize or improve?",
      "How is your innovation helping others?"
    ]
  }

  return prompts[category] || prompts.career
}

// Get AI suggestions for improving story
export const getStorySuggestions = (content) => {
  const suggestions = []
  const wordCount = content.split(/\s+/).length

  if (wordCount < 30) {
    suggestions.push({
      type: 'length',
      icon: '📝',
      message: 'Add more details about your journey - readers love specific moments!'
    })
  }

  if (!content.match(/I |my |me /i)) {
    suggestions.push({
      type: 'personal',
      icon: '💭',
      message: 'Make it more personal - use "I" to share your unique experience'
    })
  }

  if (!content.match(/\?/)) {
    suggestions.push({
      type: 'engagement',
      icon: '💬',
      message: 'Consider ending with a question to engage readers'
    })
  }

  const hasEmotion = content.match(/feel|felt|emotion|heart|soul|love|fear|proud|scared|happy|sad/i)
  if (!hasEmotion) {
    suggestions.push({
      type: 'emotion',
      icon: '❤️',
      message: 'Share how you felt - emotional stories connect deeply'
    })
  }

  return suggestions
}

// Smart search - semantic matching
export const smartSearch = (stories, query) => {
  if (!query) return stories

  const queryLower = query.toLowerCase()
  const queryWords = queryLower.split(/\s+/)

  return stories.map(story => {
    let score = 0
    const storyText = `${story.title} ${story.author} ${story.content} ${story.snippet}`.toLowerCase()

    // Exact phrase match - highest score
    if (storyText.includes(queryLower)) score += 10

    // Individual word matches
    queryWords.forEach(word => {
      if (storyText.includes(word)) score += 2
    })

    // Category match
    if (story.category.toLowerCase().includes(queryLower)) score += 5

    return { ...story, searchScore: score }
  })
  .filter(story => story.searchScore > 0)
  .sort((a, b) => b.searchScore - a.searchScore)
}

// Recommend similar stories
export const recommendStories = (currentStory, allStories, limit = 3) => {
  if (!currentStory) return []

  const recommendations = allStories
    .filter(story => story.id !== currentStory.id)
    .map(story => {
      let score = 0

      // Same category - strong signal
      if (story.category === currentStory.category) score += 5

      // Similar words in content
      const currentWords = new Set(currentStory.content.toLowerCase().split(/\s+/))
      const storyWords = story.content.toLowerCase().split(/\s+/)
      const commonWords = storyWords.filter(word => currentWords.has(word) && word.length > 4).length
      score += commonWords * 0.5

      // Similar engagement level
      const engagementDiff = Math.abs(story.likes - currentStory.likes)
      if (engagementDiff < 100) score += 2

      return { ...story, recommendScore: score }
    })
    .sort((a, b) => b.recommendScore - a.recommendScore)
    .slice(0, limit)

  return recommendations
}

// Generate story title suggestions
export const suggestTitles = (content, category) => {
  const categoryPrefixes = {
    career: ['Breaking Through', 'Rising in', 'Leading in', 'My Journey to', 'From Dreams to'],
    education: ['Learning to', 'Education Changed', 'Knowledge is', 'Breaking Barriers in', 'My Path Through'],
    resilience: ['Rising After', 'Overcoming', 'Finding Strength in', 'Never Giving Up', 'My Fight Against'],
    innovation: ['Innovating', 'Creating Change', 'Building', 'Transforming', 'My Innovation in']
  }

  const prefixes = categoryPrefixes[category] || categoryPrefixes.career
  const firstWords = content.split(/\s+/).slice(0, 5).join(' ')

  return [
    `${prefixes[0]} ${category.charAt(0).toUpperCase() + category.slice(1)}`,
    `${prefixes[1]} ${firstWords}...`,
    `${prefixes[2]} My Field`
  ]
}
