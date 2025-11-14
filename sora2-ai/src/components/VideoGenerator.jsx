import { useState } from 'react'

function VideoGenerator({ onVideoGenerated }) {
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState('10')
  const [style, setStyle] = useState('cinematic')
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)

  const styles = [
    { value: 'cinematic', label: 'Cinematic', desc: 'Movie-like quality' },
    { value: 'realistic', label: 'Realistic', desc: 'Photorealistic style' },
    { value: 'animated', label: 'Animated', desc: '3D animation style' },
    { value: 'artistic', label: 'Artistic', desc: 'Creative & stylized' }
  ]

  const durations = ['5', '10', '15', '30', '60']
  const aspectRatios = ['16:9', '9:16', '1:1', '4:3']

  const handleGenerate = async (e) => {
    e.preventDefault()
    
    if (!prompt.trim()) {
      alert('Please enter a prompt')
      return
    }

    setIsGenerating(true)
    setProgress(0)

    // Simulate video generation with progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval)
          return 95
        }
        return prev + 5
      })
    }, 200)

    // Simulate API call
    setTimeout(() => {
      clearInterval(progressInterval)
      setProgress(100)
      
      // Create mock video object
      const newVideo = {
        id: Date.now(),
        prompt: prompt,
        duration: duration,
        style: style,
        aspectRatio: aspectRatio,
        thumbnail: `https://picsum.photos/seed/${Date.now()}/800/450`,
        videoUrl: `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`,
        createdAt: new Date().toISOString()
      }

      onVideoGenerated(newVideo)
      
      setTimeout(() => {
        setIsGenerating(false)
        setProgress(0)
        setPrompt('')
        
        // Scroll to gallery
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })
      }, 1000)
    }, 4000)
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Generate Your Video
          </h2>
          <p className="text-xl text-gray-400">
            Describe your vision and let AI bring it to life
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12">
          <form onSubmit={handleGenerate}>
            {/* Prompt Input */}
            <div className="mb-8">
              <label className="block text-white font-semibold mb-3 text-lg">
                Video Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the video you want to create... (e.g., 'A serene sunset over a mountain lake with birds flying')"
                className="w-full h-32 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                disabled={isGenerating}
              />
              <div className="mt-2 text-sm text-gray-400">
                {prompt.length} / 500 characters
              </div>
            </div>

            {/* Style Selection */}
            <div className="mb-8">
              <label className="block text-white font-semibold mb-3 text-lg">
                Video Style
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {styles.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setStyle(s.value)}
                    disabled={isGenerating}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      style === s.value
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-white/20 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-white font-semibold mb-1">{s.label}</div>
                    <div className="text-xs text-gray-400">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Duration and Aspect Ratio */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-white font-semibold mb-3">
                  Duration (seconds)
                </label>
                <div className="flex gap-2">
                  {durations.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      disabled={isGenerating}
                      className={`flex-1 py-3 rounded-lg border-2 transition-all font-semibold ${
                        duration === d
                          ? 'border-purple-500 bg-purple-500/20 text-white'
                          : 'border-white/20 bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-3">
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {aspectRatios.map((ar) => (
                    <button
                      key={ar}
                      type="button"
                      onClick={() => setAspectRatio(ar)}
                      disabled={isGenerating}
                      className={`py-3 rounded-lg border-2 transition-all font-semibold ${
                        aspectRatio === ar
                          ? 'border-purple-500 bg-purple-500/20 text-white'
                          : 'border-white/20 bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {ar}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            {isGenerating && (
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Generating your video...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300 rounded-full"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="mt-2 text-sm text-gray-400 text-center">
                  {progress < 30 && "Analyzing your prompt..."}
                  {progress >= 30 && progress < 60 && "Generating video frames..."}
                  {progress >= 60 && progress < 90 && "Rendering video..."}
                  {progress >= 90 && "Finalizing..."}
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              type="submit"
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isGenerating ? 'Generating...' : 'Generate Video'}
            </button>
          </form>

          {/* Tips */}
          <div className="mt-8 p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl">
            <h4 className="text-white font-semibold mb-2">💡 Tips for better results:</h4>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Be specific and descriptive in your prompts</li>
              <li>• Include details about lighting, camera angles, and mood</li>
              <li>• Mention specific actions or movements you want to see</li>
              <li>• Experiment with different styles to find what works best</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoGenerator
