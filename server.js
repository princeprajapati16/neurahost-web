const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./api/config/database');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increased limit for Base64 images
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve uploaded files
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Helper to adapt Vercel serverless functions to Express
const adapt = (handler) => async (req, res) => {
  try {
    // Merge params into query for compatibility with Next.js/Vercel style
    req.query = { ...req.query, ...req.params };
    await handler(req, res);
  } catch (error) {
    console.error('API Error:', error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }
};

// Connect to Database
connectDB();

// --- Auth Routes ---
app.post('/api/auth/register', adapt(require('./api/auth/register')));
app.post('/api/auth/login', adapt(require('./api/auth/login')));
app.get('/api/auth/me', adapt(require('./api/auth/me')));
app.post('/api/auth/forgot-password', adapt(require('./api/auth/forgot-password')));
app.put('/api/auth/resetpassword/:resettoken', adapt(require('./api/auth/reset-password')));
app.post('/api/auth/google', adapt(require('./api/auth/google')));

// --- Pricing Routes ---
app.get('/api/pricing/all', adapt(require('./api/pricing/all')));
app.get('/api/pricing', adapt(require('./api/pricing/index')));
app.post('/api/pricing', adapt(require('./api/pricing/index')));
app.put('/api/pricing/:id', adapt(require('./api/pricing/[id]')));
app.delete('/api/pricing/:id', adapt(require('./api/pricing/[id]')));


app.get('/api/testimonials/all', adapt(require('./api/testimonials/all'))); // Must be before /:id (though 'all' is not an ID)
app.get('/api/testimonials', adapt(require('./api/testimonials/index')));
app.post('/api/testimonials', adapt(require('./api/testimonials/index')));
app.put('/api/testimonials/:id', adapt(require('./api/testimonials/[id]')));
app.delete('/api/testimonials/:id', adapt(require('./api/testimonials/[id]')));

// --- Upload Route ---
const fs = require('fs');
app.post('/api/upload', async (req, res) => {
  try {
    const { image, filename } = req.body;
    if (!image || !filename) {
      return res.status(400).json({ success: false, message: 'Missing image or filename' });
    }

    // Decode Base64
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, 'base64');

    // Generate unique name
    const uniqueName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9.-]/g, '')}`;
    const uploadPath = path.join(__dirname, 'public/uploads', uniqueName);

    // Write file
    fs.writeFileSync(uploadPath, buffer);

    res.json({
      success: true,
      url: `/uploads/${uniqueName}`,
      message: 'File uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
});

// --- FAQ Routes ---
app.get('/api/faqs/all', adapt(require('./api/faqs/all')));
app.get('/api/faqs', adapt(require('./api/faqs/index')));
app.post('/api/faqs', adapt(require('./api/faqs/index')));
app.put('/api/faqs/:id', adapt(require('./api/faqs/[id]')));
app.delete('/api/faqs/:id', adapt(require('./api/faqs/[id]')));

// --- Partner Routes ---
app.get('/api/partners', adapt(require('./api/partners/index')));
app.post('/api/partners', adapt(require('./api/partners/index')));
app.put('/api/partners/:id', adapt(require('./api/partners/[id]')));
app.delete('/api/partners/:id', adapt(require('./api/partners/[id]')));

// --- Contact Routes ---
app.get('/api/contact', adapt(require('./api/contact/index')));
app.post('/api/contact', adapt(require('./api/contact/index')));
app.put('/api/contact/:id', adapt(require('./api/contact/[id]')));
app.delete('/api/contact/:id', adapt(require('./api/contact/[id]')));

// --- Blog Routes ---
app.get('/api/blog', adapt(require('./api/blog/index')));
app.get('/api/blog/admin', adapt(require('./api/blog/admin/index')));
app.post('/api/blog/admin', adapt(require('./api/blog/admin/index')));
app.put('/api/blog/admin/:id', adapt(require('./api/blog/admin/[id]')));
app.delete('/api/blog/admin/:id', adapt(require('./api/blog/admin/[id]')));
app.get('/api/blog/:slug', adapt(require('./api/blog/[slug]')));

// Start Server
app.listen(PORT, () => {
  console.log(`\n🚀 Local API Server running on port ${PORT}`);
  console.log(`➜  http://localhost:${PORT}/api\n`);
});
