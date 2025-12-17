# YouTube Video Downloader

## Overview
This YouTube Video Downloader allows you to download YouTube videos in various qualities and formats. The application consists of both a frontend React component and a backend server that handles the actual video downloading process.

## Features
- Fetch video information (title, thumbnail, duration, etc.)
- Multiple quality options (360p, 480p, 720p, 1080p)
- Audio-only download option
- Clean and intuitive UI

## How It Works
1. The frontend component accepts a YouTube URL from the user
2. The URL is sent to the backend server to fetch video information
3. Once information is retrieved, the user can select their preferred download quality
4. The backend processes the download and provides a download link

## Technical Implementation

### Frontend Component (`components/YoutubeDownloader.tsx`)
- Built with React and TypeScript
- Includes URL validation
- Shows video information in a clean layout
- Provides multiple download options

### Backend Service (`services/youtubeService.ts`)
- Uses `ytdl-core` library to interact with YouTube
- Handles video information retrieval
- Manages video downloading in different qualities
- Formats duration and view counts for display

### Server (`server.ts`)
- Express.js server to handle API requests
- Endpoints for getting video info, available formats, and downloading
- Serves downloaded files temporarily
- Automatically deletes files after download

## Setup Instructions

1. Install dependencies:
```bash
npm install ytdl-core express cors uuid @types/cors @types/uuid
```

2. Start the backend server:
```bash
npm run server
```

3. In another terminal, start the frontend:
```bash
npm run dev
```

4. Navigate to the YouTube Downloader tool in the application

## Important Notes
- This application respects YouTube's Terms of Service
- Downloads are temporary and automatically deleted after serving
- The backend must be running for the download functionality to work
- Some videos may not be downloadable due to YouTube restrictions

## Dependencies
- `ytdl-core`: For YouTube video processing
- `express`: For the web server
- `cors`: For handling cross-origin requests
- `uuid`: For generating unique filenames
- `typescript`: For type safety