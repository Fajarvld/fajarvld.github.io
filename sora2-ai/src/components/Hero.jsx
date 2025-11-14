import { useState, useEffect } from 'react'

function Hero() {
  const [currentText, setCurrentText] = useState(0)
  const texts = [
    "Create stunning videos from text",
    "Transform ideas into reality",
    "AI-powered video generation",
    "Bring your imagination to life"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-sm text-white font-semibold mb-6">
            ✨ Powered by Advanced AI Technology
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Welcome to
          <span className="block mt-2 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Sora 2
          </span>
        </h1>
        
        <div className="h-20 mb-8">
          <p className="text-xl md:text-2xl text-gray-300 transition-all duration-500">
            {texts[currentText]}
          </p>
        </div>
        
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          Experience the next generation of AI video creation. Simply describe your vision, 
          and watch as Sora 2 transforms your words into breathtaking video content.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#generate"
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
          >
            Start Creating
          </a>
          <a 
            href="#features"
            className="px-8 py-4 bg-white/10 backdrop-blur-lg border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <div className="text-4xl font-bold text-white mb-2">10M+</div>
            <div className="text-gray-400">Videos Generated</div>
          </div>
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <div className="text-4xl font-bold text-white mb-2">500K+</div>
            <div className="text-gray-400">Active Users</div>
          </div>
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
            <div className="text-gray-400">User Rating</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
