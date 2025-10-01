// services/greenloop-knowledge.js
// Comprehensive knowledge base for GreenLoop application

export const GREENLOOP_KNOWLEDGE = {
  // App Overview
  app: {
    name: "GreenLoop",
    tagline: "Your comprehensive recycling and sustainability companion",
    description: "GreenLoop is a mobile app that makes recycling easy, rewarding, and impactful. It helps users track their environmental impact, find recycling centers, and build sustainable habits.",
    mission: "To make recycling accessible, trackable, and rewarding for everyone while building a sustainable future.",
    targetAudience: "Environmentally conscious individuals, families, and communities who want to make a positive impact on the environment."
  },

  // Core Features
  features: {
    recycling: {
      title: "Smart Recycling System",
      description: "Submit recyclable items and earn points for your environmental contributions",
      categories: [
        { name: "Metal", emoji: "🛠️", description: "Aluminum cans, steel containers, metal scraps" },
        { name: "Plastic", emoji: "🧴", description: "Bottles, containers, packaging materials" },
        { name: "Polythene", emoji: "🛍️", description: "Shopping bags, plastic wraps, packaging" },
        { name: "E-waste", emoji: "💻", description: "Electronic devices, batteries, cables" },
        { name: "Clothes", emoji: "👕", description: "Old clothing, textiles, fabric materials" },
        { name: "Paper", emoji: "📄", description: "Newspapers, magazines, cardboard, office paper" },
        { name: "Regiform", emoji: "📦", description: "Foam packaging, insulation materials" }
      ],
      process: [
        "1. Open the Recycle Form screen",
        "2. Select your location (city and district)",
        "3. Choose item categories and enter quantities",
        "4. Submit the form to earn points",
        "5. Get AI-powered reuse suggestions",
        "6. Find nearby recycling centers"
      ]
    },

    aiAssistant: {
      title: "Chatty AI Assistant",
      description: "AI-powered recycling coach powered by OpenAI GPT-3.5-turbo",
      capabilities: [
        "Answer recycling and sustainability questions",
        "Provide creative reuse ideas for specific items",
        "Give location-specific recycling advice",
        "Suggest eco-friendly lifestyle tips",
        "Help with GreenLoop app features",
        "Provide fallback responses when AI is unavailable"
      ],
      access: "Available from submission summary screen or main menu"
    },

    points: {
      title: "Points & Rewards System",
      description: "Earn points for environmental actions and track your impact",
      earningMethods: [
        "Submitting recyclable items",
        "Completing eco habits",
        "Participating in events",
        "Daily sustainable actions"
      ],
      tracking: "View your points and environmental impact in the dashboard"
    },

    centers: {
      title: "Recycling Centers Finder",
      description: "Locate nearby recycling facilities and drop-off points",
      features: [
        "Interactive map with center locations",
        "Filter by item categories",
        "Distance and contact information",
        "Center ratings and reviews"
      ],
      access: "Available from main menu or after form submission"
    },

    events: {
      title: "Community Events",
      description: "Join sustainability events and community initiatives",
      types: [
        { name: "Beach Cleanups", points: "+300 points", difficulty: "Easy" },
        { name: "Coral Restoration", points: "+500 points", difficulty: "Advanced" },
        { name: "Plastic-Free Markets", points: "+250 points", difficulty: "Medium" },
        { name: "Tree Planting", points: "+400 points", difficulty: "Medium" },
        { name: "Environmental Workshops", points: "+200 points", difficulty: "Easy" }
      ],
      features: [
        "Event listings with dates and locations",
        "Point rewards for participation",
        "Difficulty levels and requirements",
        "Community participation tracking"
      ]
    },

    habits: {
      title: "Eco Habits Tracker",
      description: "Build and track sustainable daily habits",
      availableHabits: [
        { name: "Use Reusable Water Bottle", points: "+50 points/day", description: "Avoid single-use plastic bottles" },
        { name: "Say No to Plastic Bags", points: "+30 points/day", description: "Bring your own shopping bags" },
        { name: "Join Beach Cleanups", points: "+200 points/day", description: "Participate in monthly cleanups" },
        { name: "Choose Eco Products", points: "+200 points/day", description: "Buy sustainable alternatives" }
      ],
      tracking: "Mark habits as completed daily to earn points and build sustainable routines"
    },

    notifications: {
      title: "Smart Notifications",
      description: "Stay updated with personalized alerts and tips",
      types: [
        "Form submission confirmations",
        "Points earned notifications",
        "Event reminders",
        "Habit completion prompts",
        "Environmental tips",
        "Achievement celebrations"
      ],
      storage: "All notifications are stored in Firebase and accessible in the Notifications screen"
    }
  },

  // User Roles
  roles: {
    customer: {
      title: "Customer/User",
      description: "Regular users who submit recyclable items and participate in sustainability activities",
      features: [
        "Submit recycle forms",
        "Earn points for submissions",
        "Track eco habits",
        "Join community events",
        "Find recycling centers",
        "Use AI assistant",
        "View notifications"
      ],
      dashboard: "HomeScreen with stats, quick actions, and recent activity"
    },

    center: {
      title: "Recycle Center",
      description: "Recycling facilities and organizations that manage events and track submissions",
      features: [
        "Manage community events",
        "View submission statistics",
        "Track center performance",
        "Access center-specific dashboard",
        "Manage event participants"
      ],
      dashboard: "CenterTabs with Dashboard, Events Management, and Profile"
    }
  },

  // Screens and Navigation
  screens: {
    launch: {
      LaunchScreen: "App logo and loading screen",
      LaunchIntroScreen: "Save the Sea introduction"
    },
    
    onboarding: {
      Onboarding1: "Ocean protection introduction",
      Onboarding2: "Eco habits introduction", 
      Onboarding3: "Community introduction and navigation to login"
    },

    authentication: {
      LoginScreen: "User authentication with email/password",
      SignupScreen: "User registration for customers or recycle centers"
    },

    main: {
      HomeScreen: "Main dashboard with stats, quick actions, and side menu",
      ProfileScreen: "User profile, settings, and achievements",
      NotificationsScreen: "View all notifications and alerts"
    },

    recycling: {
      RecycleFormScreen: "Submit recyclable items with categories and quantities",
      SubmissionSummaryScreen: "Confirmation screen with points earned and next actions",
      CentersListScreen: "List of nearby recycling centers",
      RecycleCentersScreen: "Interactive map of recycling facilities"
    },

    features: {
      ChatbotScreen: "AI assistant for recycling questions and reuse ideas",
      EcoHabitsScreen: "Track and manage daily eco-friendly habits",
      ActionEventsScreen: "Browse and join community sustainability events",
      OceanAwarenessScreen: "Educational content about ocean conservation"
    },

    events: {
      EventsListScreen: "Browse all available events",
      EventDetailScreen: "Detailed event information and registration",
      AddEventScreen: "Create new events (for centers)",
      ManageEventsScreen: "Manage events (for centers)"
    },

    center: {
      CenterHomeScreen: "Center dashboard with management tools",
      CenterTabs: "Navigation tabs for center users"
    }
  },

  // Technical Details
  technical: {
    platform: "React Native with Expo",
    navigation: "React Navigation (Stack and Tab navigators)",
    database: "Firebase Firestore",
    authentication: "Firebase Auth",
    ai: "OpenAI GPT-3.5-turbo API",
    maps: "Location services for recycling centers",
    notifications: "Firebase-based notification system"
  },

  // User Journey
  userJourney: {
    newUser: [
      "Launch Screen → Introduction → Onboarding (3 steps)",
      "Login/Signup → Choose role (Customer or Center)",
      "Home Dashboard → Explore features",
      "Submit first recycle form → Earn points",
      "Get AI suggestions → Find recycling centers",
      "Join events → Build eco habits"
    ],
    
    returningUser: [
      "Login → Home Dashboard",
      "Check notifications → View points",
      "Submit recycle forms → Track habits",
      "Join events → Use AI assistant",
      "Find centers → Manage profile"
    ]
  },

  // Benefits and Impact
  benefits: {
    environmental: [
      "Reduces waste going to landfills",
      "Promotes circular economy",
      "Encourages sustainable habits",
      "Supports community initiatives",
      "Tracks environmental impact"
    ],
    
    personal: [
      "Earn points for environmental actions",
      "Build sustainable daily habits",
      "Join like-minded community",
      "Learn about recycling and sustainability",
      "Access AI-powered guidance"
    ],
    
    community: [
      "Connects users with local recycling centers",
      "Facilitates community events",
      "Promotes environmental awareness",
      "Builds sustainable communities",
      "Tracks collective impact"
    ]
  }
};

// Helper function to get comprehensive app information
export function getGreenLoopInfo(query) {
  const lowerQuery = query.toLowerCase();
  
  // App overview questions
  if (lowerQuery.includes('what is greenloop') || lowerQuery.includes('greenloop app')) {
    return {
      type: 'app_overview',
      response: `**GreenLoop** is your comprehensive recycling and sustainability companion! 🌱

**What GreenLoop does:**
• **Smart Recycling**: Submit recyclable items and earn points
• **AI Assistant**: Get personalized reuse ideas and recycling tips  
• **Find Centers**: Locate nearby recycling facilities
• **Track Impact**: Monitor your environmental contribution
• **Community Events**: Join sustainability initiatives
• **Eco Habits**: Build sustainable daily routines

**Key Features:**
♻️ **7 Item Categories**: Metal, Plastic, Polythene, E-waste, Clothes, Paper, Regiform
🤖 **Chatty AI**: Your personal recycling coach (powered by OpenAI)
📍 **Location Services**: Find recycling centers near you
📊 **Points System**: Earn rewards for environmental actions
🎯 **Habit Tracking**: Build sustainable daily habits
📅 **Community Events**: Join beach cleanups, workshops, and more

**User Types:**
• **Customers**: Submit items, earn points, join events
• **Recycle Centers**: Manage events, track submissions

Ready to start your sustainable journey?`
    };
  }

  // Feature-specific questions
  if (lowerQuery.includes('recycle form') || lowerQuery.includes('submit items')) {
    return {
      type: 'recycle_form',
      response: `**Recycle Form Process:**

1. **Open Recycle Form** from main menu or dashboard
2. **Select Location**: Choose your city and district
3. **Choose Categories**: Select from 7 item types:
   • 🛠️ Metal (cans, containers)
   • 🧴 Plastic (bottles, packaging)
   • 🛍️ Polythene (bags, wraps)
   • 💻 E-waste (electronics, batteries)
   • 👕 Clothes (textiles, fabric)
   • 📄 Paper (newspapers, cardboard)
   • 📦 Regiform (foam, insulation)
4. **Enter Quantities**: Specify amounts in kg
5. **Submit Form**: Earn points and get AI suggestions
6. **Find Centers**: Locate nearby recycling facilities

**Benefits:**
• Earn points for environmental actions
• Get personalized reuse ideas
• Track your recycling impact
• Find local recycling centers`
    };
  }

  if (lowerQuery.includes('points') || lowerQuery.includes('earn')) {
    return {
      type: 'points_system',
      response: `**Points & Rewards System:**

**How to Earn Points:**
• **Recycle Submissions**: Points based on item categories and quantities
• **Eco Habits**: Daily sustainable actions (+30 to +200 points/day)
• **Community Events**: Participation rewards (+200 to +500 points)
• **Consistent Actions**: Bonus points for regular participation

**Eco Habits Available:**
• Use Reusable Water Bottle (+50 points/day)
• Say No to Plastic Bags (+30 points/day)
• Join Beach Cleanups (+200 points/day)
• Choose Eco Products (+200 points/day)

**Event Rewards:**
• Beach Cleanups: +300 points
• Coral Restoration: +500 points
• Plastic-Free Markets: +250 points
• Tree Planting: +400 points
• Workshops: +200 points

**Track Your Impact:**
View your total points and environmental contribution in the dashboard!`
    };
  }

  if (lowerQuery.includes('events') || lowerQuery.includes('community')) {
    return {
      type: 'events',
      response: `**Community Events:**

**Available Events:**
• **Beach Cleanups** (+300 points) - Easy difficulty
• **Coral Restoration Dives** (+500 points) - Advanced difficulty  
• **Plastic-Free Market Days** (+250 points) - Medium difficulty
• **Tree Planting** (+400 points) - Medium difficulty
• **Environmental Workshops** (+200 points) - Easy difficulty

**Event Features:**
• Date, time, and location details
• Difficulty levels and requirements
• Participant count and community
• Point rewards for participation
• Registration and management tools

**For Recycle Centers:**
• Create and manage events
• Track participant attendance
• Monitor event success
• Access center-specific dashboard

**Join Events:**
Browse available events, register, and contribute to your community's sustainability efforts!`
    };
  }

  if (lowerQuery.includes('habits') || lowerQuery.includes('eco habits')) {
    return {
      type: 'habits',
      response: `**Eco Habits Tracker:**

**Available Habits:**
• **Use Reusable Water Bottle** (+50 points/day)
  - Avoid single-use plastic bottles
• **Say No to Plastic Bags** (+30 points/day)  
  - Bring your own shopping bags
• **Join Beach Cleanups** (+200 points/day)
  - Participate in monthly cleanups
• **Choose Eco Products** (+200 points/day)
  - Buy sustainable alternatives

**How It Works:**
1. **Select Habits**: Choose which habits to track
2. **Daily Completion**: Mark habits as completed each day
3. **Earn Points**: Get points for consistent habit completion
4. **Track Progress**: Monitor your sustainable routine building
5. **Build Momentum**: Develop long-term eco-friendly behaviors

**Benefits:**
• Build sustainable daily routines
• Earn points for consistent actions
• Track your environmental impact
• Develop lasting eco-friendly habits

Start building your sustainable habits today!`
    };
  }

  if (lowerQuery.includes('centers') || lowerQuery.includes('recycling centers')) {
    return {
      type: 'centers',
      response: `**Recycling Centers Finder:**

**Features:**
• **Interactive Map**: Visual location of recycling facilities
• **Category Filtering**: Find centers that accept your specific items
• **Distance Information**: See how far centers are from you
• **Contact Details**: Phone numbers and addresses
• **Ratings & Reviews**: Community feedback on centers

**How to Use:**
1. **Access**: From main menu or after form submission
2. **Browse**: View all centers on map or list
3. **Filter**: By item categories you want to recycle
4. **Select**: Choose the most convenient center
5. **Navigate**: Get directions to the center

**Center Types:**
• Municipal recycling facilities
• Private recycling companies
• Community drop-off points
• Specialized e-waste centers
• Textile recycling facilities

**Benefits:**
• Find the closest recycling options
• Ensure items are properly recycled
• Support local recycling infrastructure
• Reduce transportation emissions

Make recycling convenient and effective!`
    };
  }

  if (lowerQuery.includes('ai') || lowerQuery.includes('chatbot') || lowerQuery.includes('assistant')) {
    return {
      type: 'ai_assistant',
      response: `**Chatty AI Assistant:**

**Powered by OpenAI GPT-3.5-turbo** with smart fallback system

**Capabilities:**
• **Answer Questions**: About recycling, sustainability, and eco-friendly living
• **Creative Ideas**: Personalized reuse suggestions for your items
• **Location Advice**: Recycling tips specific to your area
• **App Help**: Guidance on GreenLoop features and usage
• **Fallback System**: Always works, even when AI is unavailable

**How to Access:**
• From submission summary screen
• Main menu → AI Reuse Ideas
• After submitting recycle forms

**Smart Features:**
• **Context Aware**: Uses your location and submitted items
• **Cached Responses**: Faster answers for common questions
• **Rate Limit Handling**: Graceful fallback when API is busy
• **Personalized**: Tailored advice based on your recycling history

**Example Questions:**
• "What can I do with plastic bottles?"
• "How do I recycle e-waste safely?"
• "What is GreenLoop?"
• "Give me reuse ideas for old clothes"

Your personal recycling coach is always ready to help! 🤖`
    };
  }

  if (lowerQuery.includes('how to use') || lowerQuery.includes('how does it work')) {
    return {
      type: 'how_to_use',
      response: `**How to Use GreenLoop:**

**Getting Started:**
1. **Download & Install**: Get GreenLoop from app store
2. **Create Account**: Sign up as customer or recycle center
3. **Complete Onboarding**: Learn about app features
4. **Explore Dashboard**: Familiarize yourself with the interface

**Daily Usage:**
1. **Submit Items**: Use recycle form to submit recyclable items
2. **Track Habits**: Mark eco habits as completed daily
3. **Join Events**: Participate in community sustainability events
4. **Use AI**: Ask Chatty AI for recycling advice and ideas
5. **Find Centers**: Locate nearby recycling facilities

**Key Actions:**
• **Recycle Form**: Submit items → Earn points → Get AI suggestions
• **Eco Habits**: Track daily sustainable actions
• **Events**: Join community initiatives
• **Centers**: Find local recycling facilities
• **AI Assistant**: Get personalized recycling guidance

**Navigation:**
• **Main Menu**: Access all features from side menu
• **Dashboard**: View stats, points, and quick actions
• **Notifications**: Stay updated with alerts and tips

**Pro Tips:**
• Submit forms regularly to maximize points
• Complete eco habits daily for consistent rewards
• Join events to connect with community
• Use AI assistant for personalized advice

Start your sustainable journey today! 🌱`
    };
  }

  // Default comprehensive response
  return {
    type: 'comprehensive',
    response: `**GreenLoop - Your Complete Sustainability Companion! 🌱**

**What GreenLoop Is:**
A comprehensive mobile app that makes recycling easy, rewarding, and impactful. Track your environmental impact, find recycling centers, and build sustainable habits.

**Core Features:**

♻️ **Smart Recycling System**
• Submit 7 categories: Metal, Plastic, Polythene, E-waste, Clothes, Paper, Regiform
• Earn points for environmental actions
• Get AI-powered reuse suggestions
• Find nearby recycling centers

🤖 **Chatty AI Assistant** 
• Powered by OpenAI GPT-3.5-turbo
• Personalized recycling advice
• Creative reuse ideas
• Always available with fallback system

📊 **Points & Rewards**
• Earn points for submissions, habits, and events
• Track your environmental impact
• Build sustainable daily routines

🎯 **Eco Habits Tracker**
• Use reusable bottles (+50 points/day)
• Avoid plastic bags (+30 points/day)
• Join cleanups (+200 points/day)
• Choose eco products (+200 points/day)

📅 **Community Events**
• Beach cleanups (+300 points)
• Coral restoration (+500 points)
• Plastic-free markets (+250 points)
• Environmental workshops (+200 points)

📍 **Recycling Centers**
• Interactive map with locations
• Filter by item categories
• Contact information and ratings
• Distance and navigation

🔔 **Smart Notifications**
• Submission confirmations
• Event reminders
• Habit prompts
• Achievement celebrations

**User Types:**
• **Customers**: Submit items, earn points, join events
• **Recycle Centers**: Manage events, track submissions

**Getting Started:**
1. Create account (Customer or Center)
2. Complete onboarding
3. Submit your first recycle form
4. Start building eco habits
5. Join community events

**Technical Features:**
• React Native with Expo
• Firebase backend
• OpenAI AI integration
• Location services
• Real-time notifications

Ready to make a positive environmental impact? Start with GreenLoop! 🌿`
  };
}
