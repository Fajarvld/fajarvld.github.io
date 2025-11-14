import { useState } from 'react'

function VideoGallery({ videos }) {
  const [selectedVideo, setSelectedVideo] = useState(null)

  const handleDownload = (video) => {
    // In a real app, this would download the actual video file
    const link = document.createElement('a')
    link.href = video.videoUrl
    link.download = `sora2-${video.id}.mp4`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Video Gallery
          </h2>
          <p className="text-xl text-gray-400">
            {videos.length > 0 
              ? `${videos.length} video${videos.length !== 1 ? 's' : ''} generated`
              : 'Your generated videos will appear here'
            }
          </p>
        </div>

        {videos.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 mx-auto mb-6 bg-white/5 rounded-full flex items-center justify-center">
              <div className="text-6xl">🎬</div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">No videos yet</h3>
            <p className="text-gray-400 mb-8">
              Start creating amazing videos with AI
            </p>
            <a 
              href="#generate"
              className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
            >
              Create Your First Video
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <div 
                key={video.id}
                className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                {/* Thumbnail */}
                <div 
                  className="relative aspect-video bg-gradient-to-br from-purple-900/50 to-pink-900/50 cursor-pointer overflow-hidden"
                  onClick={() => setSelectedVideo(video)}
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.prompt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  
                  {/* Style badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-black/60 backdrop-blur-lg rounded-full text-xs text-white font-semibold">
                    {video.style}
                  </div>
                  
                  {/* Duration badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 bg-black/60 backdrop-blur-lg rounded-full text-xs text-white font-semibold">
                    {video.duration}s
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <p className="text-white font-medium mb-2 line-clamp-2">
                    {video.prompt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>{formatDate(video.createdAt)}</span>
                    <span>{video.aspectRatio}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedVideo(video)}
                      className="flex-1 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg font-semibold transition-all"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDownload(video)}
                      className="flex-1 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/50 text-white rounded-lg font-semibold transition-all"
                    >
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Modal */}
        {selectedVideo && (
          <div 
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div 
              className="max-w-5xl w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Video Player */}
              <div className="relative aspect-video bg-black">
                <video 
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full"
                >
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Video Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {selectedVideo.prompt}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                  <span>Style: <span className="text-white">{selectedVideo.style}</span></span>
                  <span>Duration: <span className="text-white">{selectedVideo.duration}s</span></span>
                  <span>Aspect Ratio: <span className="text-white">{selectedVideo.aspectRatio}</span></span>
                  <span>Created: <span className="text-white">{formatDate(selectedVideo.createdAt)}</span></span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleDownload(selectedVideo)}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                  >
                    Download Video
                  </button>
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg font-semibold transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VideoGallery
