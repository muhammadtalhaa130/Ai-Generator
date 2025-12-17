import ytdl from 'ytdl-core';
import fs from 'fs';
import path from 'path';

interface VideoInfo {
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  channel: string;
}

class YoutubeService {
  /**
   * Get video information from YouTube URL
   */
  async getVideoInfo(url: string): Promise<VideoInfo> {
    try {
      const info = await ytdl.getInfo(url);
      
      return {
        title: info.videoDetails.title,
        thumbnail: info.videoDetails.thumbnails[0].url,
        duration: this.formatDuration(parseInt(info.videoDetails.lengthSeconds)),
        views: `${this.formatNumber(parseInt(info.videoDetails.viewCount || '0'))} views`,
        channel: info.videoDetails.ownerChannelName
      };
    } catch (error) {
      throw new Error(`Failed to get video info: ${error.message}`);
    }
  }

  /**
   * Download video with specified quality
   */
  async downloadVideo(url: string, outputPath: string, quality: string = 'highest'): Promise<string> {
    return new Promise((resolve, reject) => {
      try {
        const video = ytdl(url, { quality: quality });
        
        video.on('error', (error) => {
          reject(new Error(`Download failed: ${error.message}`));
        });

        video.pipe(fs.createWriteStream(outputPath));

        video.on('end', () => {
          resolve(outputPath);
        });
      } catch (error) {
        reject(new Error(`Download setup failed: ${error.message}`));
      }
    });
  }

  /**
   * Get available formats for a video
   */
  async getAvailableFormats(url: string): Promise<ytdl.VideoFormat[]> {
    try {
      const info = await ytdl.getInfo(url);
      return info.formats.filter(format => 
        format.hasVideo && format.hasAudio
      );
    } catch (error) {
      throw new Error(`Failed to get formats: ${error.message}`);
    }
  }

  /**
   * Format duration from seconds to human readable format
   */
  private formatDuration(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  /**
   * Format large numbers for display
   */
  private formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }
}

export default new YoutubeService();