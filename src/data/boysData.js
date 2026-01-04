// SoulSpace Companion Data
// This data contains profiles of emotional support companions

export const supportCategories = [
  {
    id: 'listener',
    title: 'Listener',
    emoji: '👂',
    description: 'Calm, patient, and attentive; listens without judgment',
    color: 'from-blue-100 to-blue-50',
    borderColor: 'border-blue-300'
  },
  {
    id: 'motivator',
    title: 'Motivator',
    emoji: '⚡',
    description: 'Encouraging, positive, and confidence-boosting',
    color: 'from-amber-100 to-amber-50',
    borderColor: 'border-amber-300'
  },
  {
    id: 'comforter',
    title: 'Comforter',
    emoji: '🤗',
    description: 'Emotionally warm, reassuring, and empathetic',
    color: 'from-rose-100 to-rose-50',
    borderColor: 'border-rose-300'
  },
  {
    id: 'bestfriend',
    title: 'Best-Friend Vibe',
    emoji: '😊',
    description: 'Friendly, casual, and light-hearted emotional support',
    color: 'from-purple-100 to-purple-50',
    borderColor: 'border-purple-300'
  },
  {
    id: 'mentor',
    title: 'Mentor Type',
    emoji: '🌟',
    description: 'Mature, thoughtful, and guidance-oriented',
    color: 'from-teal-100 to-teal-50',
    borderColor: 'border-teal-300'
  }
];

export const companions = [
  {
    id: 1,
    name: 'Alex',
    age: 28,
    category: 'listener',
    categoryTitle: 'Listener',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
    bio: 'I believe in the power of being heard. I\'m here to listen to your thoughts and feelings without judgment, offering a safe space where you can express yourself freely.',
    emotionalSupportStyle: [
      'Patient and attentive listening',
      'Creating a non-judgmental space',
      'Asking thoughtful follow-up questions',
      'Validating your feelings and experiences',
      'Helping you feel understood and heard'
    ],
    howIHelp: [
      'Patient listening to your worries and concerns',
      'Emotional validation without trying to fix everything',
      'Helping reduce overthinking through conversation',
      'Offering a calm perspective and reassurance',
      'Being present during your difficult moments'
    ],
    availability: 'Available daily, 6 PM - 12 AM',
    interests: ['Psychology', 'Philosophy', 'Music', 'Reading']
  },
  {
    id: 2,
    name: 'Jordan',
    age: 26,
    category: 'motivator',
    categoryTitle: 'Motivator',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop',
    bio: 'I\'m passionate about helping you discover your inner strength. Let\'s work together to build confidence and find the motivation you need to overcome challenges.',
    emotionalSupportStyle: [
      'Positive reinforcement and encouragement',
      'Confidence-boosting conversations',
      'Goal-oriented support and accountability',
      'Helping you recognize your strengths',
      'Inspiring action through motivation'
    ],
    howIHelp: [
      'Encouraging you to see your potential',
      'Offering positive perspective on challenges',
      'Helping you build confidence and self-belief',
      'Motivating you through difficult periods',
      'Celebrating your wins, big and small'
    ],
    availability: 'Available daily, 5 PM - 11 PM',
    interests: ['Fitness', 'Personal Development', 'Sports', 'Coaching']
  },
  {
    id: 3,
    name: 'River',
    age: 30,
    category: 'comforter',
    categoryTitle: 'Comforter',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&h=500&fit=crop',
    bio: 'Empathy is my superpower. I\'m here to wrap you in warmth and reassurance, making sure you feel cared for and supported through every emotional moment.',
    emotionalSupportStyle: [
      'Warm and empathetic communication',
      'Emotional validation and reassurance',
      'Creating a cozy, safe emotional space',
      'Offering comfort through difficult times',
      'Genuine care and concern'
    ],
    howIHelp: [
      'Providing emotional warmth and comfort',
      'Reassuring you during anxious moments',
      'Offering gentle guidance and perspective',
      'Helping you feel less alone and overwhelmed',
      'Creating a safe harbor for your emotions'
    ],
    availability: 'Available daily, 7 PM - 1 AM',
    interests: ['Art', 'Meditation', 'Cooking', 'Nature']
  },
  {
    id: 4,
    name: 'Sam',
    age: 25,
    category: 'bestfriend',
    categoryTitle: 'Best-Friend Vibe',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop',
    bio: 'Think of me as that friend you can laugh with, vent to, and just be yourself around. Let\'s keep things light, fun, and genuinely supportive.',
    emotionalSupportStyle: [
      'Casual, friendly conversations',
      'Light-hearted humor and laughter',
      'Genuine friendship and understanding',
      'Fun and relatable support',
      'Being a true friend who gets you'
    ],
    howIHelp: [
      'Making you laugh when you need it most',
      'Offering genuine friendship and support',
      'Helping you lighten your mood',
      'Being someone you can truly be yourself with',
      'Supporting you without taking things too seriously'
    ],
    availability: 'Available daily, 6 PM - 12 AM',
    interests: ['Gaming', 'Movies', 'Comedy', 'Outdoor Activities']
  },
  {
    id: 5,
    name: 'Casey',
    age: 32,
    category: 'mentor',
    categoryTitle: 'Mentor Type',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
    bio: 'With years of life experience, I\'m here to offer thoughtful guidance and mature perspective. Let\'s navigate your challenges together with wisdom and care.',
    emotionalSupportStyle: [
      'Thoughtful and mature perspective',
      'Wise guidance based on experience',
      'Helping you gain clarity and direction',
      'Supporting your personal growth',
      'Offering practical wisdom and insight'
    ],
    howIHelp: [
      'Offering mature perspective on situations',
      'Helping you gain clarity and direction',
      'Sharing life experience and wisdom',
      'Guiding you through difficult decisions',
      'Supporting your growth and self-discovery'
    ],
    availability: 'Available daily, 7 PM - 11 PM',
    interests: ['Philosophy', 'Travel', 'Mentoring', 'Personal Growth']
  },
  {
    id: 6,
    name: 'Morgan',
    age: 27,
    category: 'listener',
    categoryTitle: 'Listener',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop',
    bio: 'I\'m that person who genuinely cares about understanding what you\'re going through. No judgment, just authentic listening and support.',
    emotionalSupportStyle: [
      'Deep, authentic listening',
      'Genuine curiosity about your experience',
      'Emotional presence and attentiveness',
      'Creating safe conversational spaces',
      'Validating all your emotions'
    ],
    howIHelp: [
      'Listening with full presence and care',
      'Understanding your unique situation',
      'Validating your emotional experience',
      'Helping you process complex feelings',
      'Offering a compassionate perspective'
    ],
    availability: 'Available daily, 5 PM - 10 PM',
    interests: ['Counseling', 'Writing', 'Podcasts', 'Human Connection']
  },
  {
    id: 7,
    name: 'Quinn',
    age: 24,
    category: 'motivator',
    categoryTitle: 'Motivator',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&h=500&fit=crop',
    bio: 'Let\'s turn those challenges into opportunities! I\'m here to remind you of your strength and help you find the courage to move forward.',
    emotionalSupportStyle: [
      'Enthusiastic encouragement',
      'Strength-highlighting and empowerment',
      'Action-oriented support',
      'Positive energy and optimism',
      'Belief in your capabilities'
    ],
    howIHelp: [
      'Reminding you of your strength and resilience',
      'Offering practical steps forward',
      'Providing enthusiastic encouragement',
      'Helping you see possibilities, not obstacles',
      'Empowering you to take action'
    ],
    availability: 'Available daily, 6 PM - 11 PM',
    interests: ['Entrepreneurship', 'Self-help', 'Wellness', 'Goal Setting']
  },
  {
    id: 8,
    name: 'Taylor',
    age: 29,
    category: 'comforter',
    categoryTitle: 'Comforter',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
    bio: 'Your emotional comfort is my priority. I create a warm space where you can share your worries and receive genuine care and reassurance.',
    emotionalSupportStyle: [
      'Nurturing and caring communication',
      'Emotional availability',
      'Soothing and calming presence',
      'Deep empathy and understanding',
      'Comfort-focused support'
    ],
    howIHelp: [
      'Creating a warm, welcoming emotional space',
      'Providing reassurance during distress',
      'Offering comfort without judgment',
      'Helping you feel safe and understood',
      'Supporting your emotional healing'
    ],
    availability: 'Available daily, 7 PM - 12 AM',
    interests: ['Yoga', 'Herbal Remedies', 'Spirituality', 'Wellness']
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Emma',
    text: 'SoulSpace helped me feel less alone during my most difficult times. Having someone to listen without judgment made all the difference.',
    category: 'listener'
  },
  {
    id: 2,
    name: 'Sophia',
    text: 'I found the motivation I was looking for! The support I received helped me believe in myself again.',
    category: 'motivator'
  },
  {
    id: 3,
    name: 'Olivia',
    text: 'The comforting conversations really helped me calm down during my anxiety episodes. I felt so cared for.',
    category: 'comforter'
  }
];
