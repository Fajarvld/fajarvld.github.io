function Features() {
  const features = [
    {
      title: "Text-to-Video",
      description: "Transform any text description into stunning, high-quality video content with advanced AI understanding.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Multiple Styles",
      description: "Choose from cinematic, realistic, animated, or artistic styles to match your creative vision.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "HD Quality",
      description: "Generate videos in stunning 1080p or 4K resolution with smooth motion and realistic details.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Fast Generation",
      description: "Create professional videos in minutes, not hours. Our optimized AI delivers results quickly.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Custom Duration",
      description: "Generate videos from 5 seconds to 60 seconds, perfect for any platform or use case.",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      title: "Commercial Use",
      description: "Full commercial rights for all generated content. Use your videos anywhere without restrictions.",
      gradient: "from-pink-500 to-rose-500"
    }
  ]

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to create professional AI-generated videos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              {/* Gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} rounded-t-2xl`}></div>
              
              {/* Icon placeholder with gradient */}
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl mb-6 flex items-center justify-center text-white text-2xl font-bold`}>
                {index + 1}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional info section */}
        <div className="mt-20 bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-lg border border-white/10 rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Create Amazing Videos?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of creators, marketers, and businesses using Sora 2 to bring their ideas to life.
          </p>
          <a 
            href="#generate"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
          >
            Get Started Now
          </a>
        </div>
      </div>
    </div>
  )
}

export default Features
