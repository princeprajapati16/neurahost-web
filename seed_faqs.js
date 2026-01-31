const mongoose = require('mongoose');
const dotenv = require('dotenv');
const FAQ = require('./api/models/FAQ');
const connectDB = require('./api/config/database');

dotenv.config();

const faqs = [
  {
    question: "What type of hosting is right for me?",
    answer: "The right hosting depends on your website's needs. Shared hosting is great for beginners and small sites. VPS is ideal for growing businesses needing more control. Dedicated servers offer maximum performance for high-traffic sites. Our team can help assess your specific requirements.",
    category: "General",
    order: 1,
    isActive: true
  },
  {
    question: "Do you offer a money-back guarantee?",
    answer: "Yes, we offer a 30-day money-back guarantee on all our shared and VPS hosting plans. If you're not completely satisfied with our service within the first 30 days, we'll refund your hosting fees, no questions asked.",
    category: "Billing",
    order: 2,
    isActive: true
  },
  {
    question: "Can I upgrade my hosting plan later?",
    answer: "Absolutely! You can upgrade your hosting plan at any time as your website grows. Our seamless upgrade process ensures zero downtime, and you'll only pay the prorated difference for the remainder of your billing cycle.",
    category: "Technical",
    order: 3,
    isActive: true
  },
  {
    question: "Is my website backed up automatically?",
    answer: "Yes, we provide free daily automated backups for all hosting accounts. We retain these backups for 30 days, allowing you to easily restore your website or specific files from any point in that period directly from your control panel.",
    category: "Technical",
    order: 4,
    isActive: true
  },
  {
    question: "Do you provide free SSL certificates?",
    answer: "Yes, we include free Let's Encrypt SSL certificates with all our hosting plans. They are installed and renewed automatically, ensuring your website is always secure and trusted by visitors and search engines.",
    category: "Security",
    order: 5,
    isActive: true
  }
];

const seedFAQs = async () => {
    try {
        await connectDB();
        await FAQ.deleteMany({}); // Clear existing to avoid duplicates if re-run
        await FAQ.insertMany(faqs);
        console.log('FAQs seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding FAQs:', error);
        process.exit(1);
    }
};

seedFAQs();
