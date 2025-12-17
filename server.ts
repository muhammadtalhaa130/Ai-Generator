import express, { Request, Response } from 'express';
import cors from 'cors';
import youtubeService from './services/youtubeService';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = process.env.PORT || 3001;
const DOWNLOADS_DIR = path.join(__dirname, 'downloads');

// Create downloads directory if it doesn't exist
if (!fs.existsSync(DOWNLOADS_DIR)) {
  fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
}

app.use(cors());
app.use(express.json());

// Endpoint to get video information
app.get('/api/video-info', async (req: Request, res: Response) => {
  try {
    const { url } = req.query;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'URL parameter is required' });
    }

    const videoInfo = await youtubeService.getVideoInfo(url);
    res.json(videoInfo);
  } catch (error) {
    console.error('Error fetching video info:', error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint to download video
app.post('/api/download', async (req: Request, res: Response) => {
  try {
    const { url, quality } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Generate unique filename
    const fileName = `${uuidv4()}.mp4`;
    const filePath = path.join(DOWNLOADS_DIR, fileName);

    // Start download
    await youtubeService.downloadVideo(url, filePath, quality || 'highest');

    // Provide download link
    res.json({ 
      success: true, 
      downloadUrl: `/download/${fileName}`,
      fileName
    });
  } catch (error) {
    console.error('Error downloading video:', error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint to get available formats
app.get('/api/formats', async (req: Request, res: Response) => {
  try {
    const { url } = req.query;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'URL parameter is required' });
    }

    const formats = await youtubeService.getAvailableFormats(url);
    res.json(formats);
  } catch (error) {
    console.error('Error fetching formats:', error);
    res.status(500).json({ error: error.message });
  }
});

// Serve downloaded files
app.get('/download/:filename', (req: Request, res: Response) => {
  const filename = req.params.filename;
  const filePath = path.join(DOWNLOADS_DIR, filename);

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  // Set headers for download
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Content-Type', 'video/mp4');

  // Stream the file
  const stream = fs.createReadStream(filePath);
  stream.pipe(res);

  // Delete file after download
  stream.on('end', () => {
    fs.unlinkSync(filePath);
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Downloads directory: ${DOWNLOADS_DIR}`);
});