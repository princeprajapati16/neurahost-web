const mongoose = require('mongoose');

// MongoDB connection string - UPDATE THIS WITH YOUR MONGODB URI
const MONGODB_URI = 'mongodb+srv://anshulsharma6163:Kf3w0ReMLxa83q5U@cluster0.v7fwv9o.mongodb.net/hosting-website?retryWrites=true&w=majority';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Import models
const User = require('./api/models/User');
const PricingPlan = require('./api/models/PricingPlan');
const Testimonial = require('./api/models/Testimonial');
const FAQ = require('./api/models/FAQ');

async function seedDatabase() {
  try {
    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await PricingPlan.deleteMany({});
    await Testimonial.deleteMany({});
    await FAQ.deleteMany({});

    // Create admin user
    console.log('Creating admin user...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123', // Will be hashed automatically
      role: 'admin'
    });
    console.log('✓ Admin user created: admin@example.com / admin123');

    // Create pricing plans
    console.log('Creating pricing plans...');
    await PricingPlan.create([
      {
        name: 'Starter',
        description: 'Perfect for small projects and personal websites',
        monthlyPrice: 9.99,
        annualPrice: 99.99,
        features: [
          '10 GB SSD Storage',
          '100 GB Bandwidth',
          '1 Website',
          'Free SSL Certificate',
          'Email Support',
          '99.9% Uptime'
        ],
        popular: false,
        isActive: true,
        order: 1
      },
      {
        name: 'Professional',
        description: 'Ideal for growing businesses and agencies',
        monthlyPrice: 24.99,
        annualPrice: 249.99,
        features: [
          '50 GB NVMe SSD Storage',
          'Unlimited Bandwidth',
          '5 Websites',
          'Free SSL & CDN',
          'Priority Support',
          '99.99% Uptime',
          'Daily Backups',
          'Free Domain'
        ],
        popular: true,
        isActive: true,
        order: 2
      },
      {
        name: 'Enterprise',
        description: 'Advanced features for high-traffic sites',
        monthlyPrice: 49.99,
        annualPrice: 499.99,
        features: [
          '200 GB NVMe SSD Storage',
          'Unlimited Bandwidth',
          'Unlimited Websites',
          'Free SSL & CDN',
          '24/7 Phone Support',
          '99.99% Uptime',
          'Hourly Backups',
          'Free Domain',
          'Dedicated IP',
          'Advanced Security'
        ],
        popular: false,
        isActive: true,
        order: 3
      }
    ]);
    console.log('✓ Pricing plans created');

    // Create testimonials
    console.log('Creating testimonials...');
    await Testimonial.create([
      {
        name: 'Sarah Johnson',
        role: 'CEO, TechStartup Inc.',
        content: 'HostPro has been instrumental in our growth. The performance is exceptional, and their support team is always there when we need them. Best hosting decision we\'ve made!',
        rating: 5,
        avatar: 'SJ',
        approved: true
      },
      {
        name: 'Michael Chen',
        role: 'Developer, WebStudio',
        content: 'As a developer, I need reliability and speed. HostPro delivers both flawlessly. The one-click installations and daily backups give me peace of mind to focus on building.',
        rating: 5,
        avatar: 'MC',
        approved: true
      },
      {
        name: 'Emily Rodriguez',
        role: 'Blogger, LifestyleMag',
        content: 'My blog has never loaded faster! The migration was seamless, and the customer service is top-notch. I\'ve recommended HostPro to all my blogging friends.',
        rating: 5,
        avatar: 'ER',
        approved: false // Pending approval
      }
    ]);
    console.log('✓ Testimonials created');

    // Create FAQs
    console.log('Creating FAQs...');
    await FAQ.create([
      {
        question: 'What type of hosting is right for me?',
        answer: 'It depends on your needs. Shared hosting is perfect for beginners and small websites, VPS offers more control and resources for growing sites, and dedicated servers provide maximum performance for high-traffic applications. Our team can help you choose the best option.',
        category: 'General',
        order: 1,
        isActive: true
      },
      {
        question: 'Do you offer a money-back guarantee?',
        answer: 'Yes! We offer a 30-day money-back guarantee on all hosting plans. If you\'re not completely satisfied within the first 30 days, we\'ll refund your payment—no questions asked.',
        category: 'Billing',
        order: 2,
        isActive: true
      },
      {
        question: 'Can I upgrade my hosting plan later?',
        answer: 'Absolutely! You can upgrade your hosting plan at any time through your control panel. The upgrade is instant, and we\'ll credit any remaining time from your current plan toward the new one.',
        category: 'General',
        order: 3,
        isActive: true
      },
      {
        question: 'Is my website backed up automatically?',
        answer: 'Yes, we perform daily automatic backups of all websites on our servers. You can also create manual backups anytime through your control panel. Backups are retained for 30 days.',
        category: 'Technical',
        order: 4,
        isActive: true
      },
      {
        question: 'Do you provide free SSL certificates?',
        answer: 'Yes! All our hosting plans include free SSL certificates through Let\'s Encrypt. SSL certificates are essential for security and SEO, and we make it easy to install them with just one click.',
        category: 'Security',
        order: 5,
        isActive: true
      }
    ]);
    console.log('✓ FAQs created');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Admin Login Credentials:');
    console.log('   Email: admin@example.com');
    console.log('   Password: admin123');
    console.log('\n🔗 Access admin panel at: http://localhost:5173/admin');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
