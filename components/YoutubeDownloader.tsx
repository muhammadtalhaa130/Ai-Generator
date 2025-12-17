import React, { useState } from 'react';

const YoutubeDownloader = () => {
  const [videoUrl, setVideoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [videoInfo, setVideoInfo] = useState<any>(null);

  const validateYouTubeUrl = (url: string) => {
    const regExp = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/;
    return regExp.test(url);
  };

  const fetchVideoInfo = async () => {
    if (!validateYouTubeUrl(videoUrl)) {
      setError('Please enter a valid YouTube URL');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      // In a real implementation, this would call a backend service
      // For demo purposes, we'll simulate the API response
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock data for demonstration
      setVideoInfo({
        title: 'Sample Video Title',
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
        duration: '3:45',
        views: '1.2M views',
        channel: 'Sample Channel'
      });
    } catch (err) {
      setError('Failed to fetch video information. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadVideo = (quality: string) => {
    // In a real implementation, this would initiate the actual download
    alert(`Downloading video in ${quality} quality. In a real implementation, this would download the video.`);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">YouTube Video Downloader</h2>
      
      <div className="mb-6">
        <label htmlFor="videoUrl" className="block text-sm font-medium text-gray-700 mb-2">
          YouTube Video URL
        </label>
        <div className="flex">
          <input
            type="text"
            id="videoUrl"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Paste YouTube URL here..."
            className="flex-grow px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={fetchVideoInfo}
            disabled={isLoading}
            className={`px-6 py-2 rounded-r-lg font-medium ${
              isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {isLoading ? 'Loading...' : 'Fetch'}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>

      {videoInfo && (
        <div className="border border-gray-200 rounded-lg p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-1/3">
              <img 
                src={videoInfo.thumbnail} 
                alt="Video thumbnail" 
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="md:w-2/3">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{videoInfo.title}</h3>
              <p className="text-gray-600 mb-1"><span className="font-medium">Channel:</span> {videoInfo.channel}</p>
              <p className="text-gray-600 mb-1"><span className="font-medium">Duration:</span> {videoInfo.duration}</p>
              <p className="text-gray-600 mb-4"><span className="font-medium">Views:</span> {videoInfo.views}</p>
              
              <div className="mt-4">
                <h4 className="font-medium text-gray-700 mb-2">Download Options:</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button 
                    onClick={() => downloadVideo('360p')}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
                  >
                    360p
                  </button>
                  <button 
                    onClick={() => downloadVideo('480p')}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
                  >
                    480p
                  </button>
                  <button 
                    onClick={() => downloadVideo('720p')}
                    className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors text-sm"
                  >
                    720p
                  </button>
                  <button 
                    onClick={() => downloadVideo('1080p')}
                    className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors text-sm"
                  >
                    1080p
                  </button>
                  <button 
                    onClick={() => downloadVideo('Audio Only')}
                    className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition-colors text-sm col-span-2 sm:col-span-1"
                  >
                    Audio Only
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-800 mb-2">Important Notice:</h3>
        <p className="text-sm text-blue-700">
          This is a frontend demonstration. A fully functional YouTube downloader requires a backend service 
          to handle video processing due to YouTube's terms of service and CORS restrictions. 
          The actual download functionality would need to be implemented on a server.
        </p>
      </div>
    </div>
  );
};

export default YoutubeDownloader;