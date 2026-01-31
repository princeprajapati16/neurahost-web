const mongoose = require('mongoose');

// MongoDB connection string - UPDATE THIS WITH YOUR MONGODB URI
const MONGODB_URI = 'mongodb+srv://anshulsharma6163:Kf3w0ReMLxa83q5U@cluster0.v7fwv9o.mongodb.net/hosting-website?retryWrites=true&w=majority';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Import model
const Testimonial = require('./api/models/Testimonial');

async function clearTestimonials() {
  try {
    // Clear existing data
    console.log('Clearing existing testimonials...');
    const result = await Testimonial.deleteMany({});
    console.log(`✓ Deleted ${result.deletedCount} testimonials`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error clearing testimonials:', error);
    process.exit(1);
  }
}

clearTestimonials();
