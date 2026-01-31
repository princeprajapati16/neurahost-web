const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://anshulsharma6163:Kf3w0ReMLxa83q5U@cluster0.v7fwv9o.mongodb.net/hosting-website?retryWrites=true&w=majority';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Import models
const User = require('./api/models/User');
const PricingPlan = require('./api/models/PricingPlan');
const Testimonial = require('./api/models/Testimonial');
const FAQ = require('./api/models/FAQ');
const Partner = require('./api/models/Partner');
const ContactSubmission = require('./api/models/ContactSubmission');
const BlogPost = require('./api/models/BlogPost');

async function seedDatabase() {
    try {
        console.log('\n🗑️  Clearing existing data...\n');

        // Clear existing data
        await User.deleteMany({});
        await PricingPlan.deleteMany({});
        await Testimonial.deleteMany({});
        await FAQ.deleteMany({});
        await Partner.deleteMany({});
        await ContactSubmission.deleteMany({});
        await BlogPost.deleteMany({});

        console.log('✓ Database cleared\n');

        // ========== CREATE ADMIN USER ==========
        console.log('👤 Creating admin user...');
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123', // Will be hashed automatically
            role: 'admin'
        });
        console.log('✓ Admin user created: admin@example.com / admin123\n');

        // ========== CREATE PRICING PLANS ==========
        console.log('💰 Creating pricing plans...');
        const pricingPlans = await PricingPlan.create([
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
                    '99.9% Uptime',
                    'cPanel Control Panel',
                    'One-Click WordPress Install'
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
                    'Free Domain',
                    'Advanced Security',
                    'Staging Environment'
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
                    'Advanced Security',
                    'White Label Options',
                    'Priority Server Resources'
                ],
                popular: false,
                isActive: true,
                order: 3
            }
        ]);
        console.log(`✓ Created ${pricingPlans.length} pricing plans\n`);

        // ========== CREATE TESTIMONIALS ==========
        console.log('⭐ Creating testimonials...');
        const testimonials = await Testimonial.create([
            {
                name: 'Sarah Johnson',
                role: 'CEO, TechStartup Inc.',
                content: 'NeuraHost has been instrumental in our growth. The performance is exceptional, and their support team is always there when we need them. Best hosting decision we\'ve made!',
                rating: 5,
                avatar: 'SJ',
                approved: true
            },
            {
                name: 'Michael Chen',
                role: 'Developer, WebStudio',
                content: 'As a developer, I need reliability and speed. NeuraHost delivers both flawlessly. The one-click installations and daily backups give me peace of mind to focus on building.',
                rating: 5,
                avatar: 'MC',
                approved: true
            },
            {
                name: 'Emily Rodriguez',
                role: 'Blogger, LifestyleMag',
                content: 'My blog has never loaded faster! The migration was seamless, and the customer service is top-notch. I\'ve recommended NeuraHost to all my blogging friends.',
                rating: 5,
                avatar: 'ER',
                approved: true
            },
            {
                name: 'David Park',
                role: 'E-commerce Owner',
                content: 'Running an online store requires 100% uptime. NeuraHost has delivered consistently for over 2 years. Their infrastructure is rock-solid and support is phenomenal.',
                rating: 5,
                avatar: 'DP',
                approved: true
            },
            {
                name: 'Lisa Thompson',
                role: 'Digital Marketer',
                content: 'The speed improvements after switching to NeuraHost were immediately noticeable. Our page load times dropped by 60%, which significantly improved our SEO rankings.',
                rating: 5,
                avatar: 'LT',
                approved: false // Pending approval
            },
            {
                name: 'James Wilson',
                role: 'Freelance Designer',
                content: 'Great value for money! The Professional plan gives me everything I need to host multiple client sites. The staging environment is a game-changer.',
                rating: 4,
                avatar: 'JW',
                approved: false // Pending approval
            }
        ]);
        console.log(`✓ Created ${testimonials.length} testimonials (${testimonials.filter(t => t.approved).length} approved)\n`);

        // ========== CREATE FAQs ==========
        console.log('❓ Creating FAQs...');
        const faqs = await FAQ.create([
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
            },
            {
                question: 'What is your uptime guarantee?',
                answer: 'We guarantee 99.9% uptime on all our hosting plans. Our infrastructure is built with redundancy and monitored 24/7 to ensure your website stays online.',
                category: 'Technical',
                order: 6,
                isActive: true
            },
            {
                question: 'Can I host multiple websites on one plan?',
                answer: 'Yes! Our Professional and Enterprise plans support multiple websites. The Starter plan is limited to one website, but you can upgrade anytime.',
                category: 'General',
                order: 7,
                isActive: true
            },
            {
                question: 'Do you offer email hosting?',
                answer: 'Yes, all our plans include professional email hosting with your domain name. You get spam protection, webmail access, and support for popular email clients.',
                category: 'Features',
                order: 8,
                isActive: true
            },
            {
                question: 'How do I migrate my existing website?',
                answer: 'We offer free website migration for all new customers. Our expert team will handle the entire migration process, ensuring zero downtime and data integrity.',
                category: 'Technical',
                order: 9,
                isActive: true
            },
            {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are processed securely.',
                category: 'Billing',
                order: 10,
                isActive: true
            }
        ]);
        console.log(`✓ Created ${faqs.length} FAQs\n`);

        // ========== CREATE PARTNERS ==========
        console.log('🤝 Creating partners...');
        const partners = await Partner.create([
            {
                name: 'Google Cloud',
                logo: 'https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg'
            },
            {
                name: 'Amazon Web Services',
                logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg'
            },
            {
                name: 'Microsoft Azure',
                logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg'
            },
            {
                name: 'Cloudflare',
                logo: 'https://www.cloudflare.com/img/logo-web-badges/cf-logo-on-white-bg.svg'
            },
            {
                name: 'DigitalOcean',
                logo: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/DigitalOcean_logo.svg'
            },
            {
                name: 'cPanel',
                logo: 'https://cpanel.net/wp-content/uploads/2019/03/cpanel-logo.svg'
            }
        ]);
        console.log(`✓ Created ${partners.length} partners\n`);

        // ========== CREATE CONTACT SUBMISSIONS ==========
        console.log('📧 Creating contact submissions...');
        const contacts = await ContactSubmission.create([
            {
                name: 'John Anderson',
                email: 'john.anderson@techcorp.com',
                subject: 'Enterprise Hosting Inquiry',
                message: 'We are looking for a reliable hosting solution for our enterprise application. We need high availability, scalability, and 24/7 support. Can you provide a custom quote?',
                businessName: 'TechCorp Solutions',
                businessDescription: 'Enterprise software development company',
                requirements: 'High-traffic application hosting with dedicated resources',
                status: 'new',
                submittedAt: new Date('2024-01-15T10:30:00')
            },
            {
                name: 'Maria Garcia',
                email: 'maria@designstudio.com',
                subject: 'Website Migration Support',
                message: 'I need help migrating 3 client websites from my current host. What is your migration process and timeline?',
                status: 'read',
                submittedAt: new Date('2024-01-14T14:20:00')
            },
            {
                name: 'Robert Kim',
                email: 'robert.kim@startup.io',
                subject: 'Startup Hosting Package',
                message: 'Our startup is launching next month. We need a hosting solution that can scale as we grow. What do you recommend?',
                businessName: 'StartupIO',
                businessDescription: 'SaaS platform for project management',
                requirements: 'Scalable hosting with room for growth',
                status: 'replied',
                submittedAt: new Date('2024-01-13T09:15:00')
            },
            {
                name: 'Jennifer Lee',
                email: 'jen@ecommerce.shop',
                subject: 'E-commerce Hosting Question',
                message: 'I run an online store with WooCommerce. Do your plans support e-commerce sites? What about PCI compliance?',
                status: 'new',
                submittedAt: new Date('2024-01-16T16:45:00')
            },
            {
                name: 'Alex Thompson',
                email: 'alex@blognetwork.com',
                subject: 'Multi-site WordPress Hosting',
                message: 'I manage a network of 10 WordPress blogs. Can your Professional plan handle this, or should I look at Enterprise?',
                status: 'read',
                submittedAt: new Date('2024-01-12T11:00:00')
            }
        ]);
        console.log(`✓ Created ${contacts.length} contact submissions\n`);

        // ========== CREATE BLOG POSTS ==========
        console.log('📝 Creating blog posts...');
        const blogPosts = await BlogPost.create([
            {
                title: 'The Ultimate Guide to Website Performance Optimization',
                slug: 'ultimate-guide-website-performance-optimization',
                excerpt: 'Learn proven strategies to make your website lightning-fast and improve user experience.',
                content: `# Introduction

Website performance is crucial for user experience and SEO. In this comprehensive guide, we'll explore proven strategies to optimize your website's speed and performance.

## Why Performance Matters

- **User Experience**: 53% of mobile users abandon sites that take longer than 3 seconds to load
- **SEO Rankings**: Google uses page speed as a ranking factor
- **Conversion Rates**: A 1-second delay can reduce conversions by 7%

## Key Optimization Strategies

### 1. Image Optimization
- Use modern formats like WebP
- Implement lazy loading
- Compress images without quality loss

### 2. Minimize HTTP Requests
- Combine CSS and JavaScript files
- Use CSS sprites for icons
- Implement browser caching

### 3. Enable Compression
- Use Gzip or Brotli compression
- Minify CSS, JavaScript, and HTML

### 4. Use a Content Delivery Network (CDN)
- Distribute content globally
- Reduce latency for international users

## Conclusion

Implementing these strategies will significantly improve your website's performance and user satisfaction.`,
                category: 'Performance',
                tags: ['optimization', 'speed', 'seo', 'web development'],
                author: admin._id,
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                status: 'published',
                readTime: '8 min read',
                publishedAt: new Date('2024-01-10T10:00:00')
            },
            {
                title: 'Understanding SSL Certificates: A Complete Guide',
                slug: 'understanding-ssl-certificates-complete-guide',
                excerpt: 'Everything you need to know about SSL certificates and why they\'re essential for your website.',
                content: `# What is an SSL Certificate?

An SSL (Secure Sockets Layer) certificate is a digital certificate that authenticates a website's identity and enables an encrypted connection.

## Why You Need SSL

1. **Security**: Protects sensitive data
2. **Trust**: Builds visitor confidence
3. **SEO**: Google favors HTTPS sites
4. **Compliance**: Required for PCI DSS

## Types of SSL Certificates

### Domain Validated (DV)
- Basic validation
- Issued quickly
- Best for blogs and small sites

### Organization Validated (OV)
- Moderate validation
- Shows organization details
- Good for businesses

### Extended Validation (EV)
- Highest validation
- Green address bar
- Ideal for e-commerce

## How to Get SSL

All our hosting plans include free SSL certificates through Let's Encrypt!`,
                category: 'Security',
                tags: ['ssl', 'security', 'https', 'encryption'],
                author: admin._id,
                image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800',
                status: 'published',
                readTime: '6 min read',
                publishedAt: new Date('2024-01-08T14:30:00')
            },
            {
                title: 'WordPress vs Custom Development: Which is Right for You?',
                slug: 'wordpress-vs-custom-development',
                excerpt: 'Comparing WordPress and custom development to help you make the right choice for your project.',
                content: `# The Great Debate

Choosing between WordPress and custom development is a common dilemma. Let's break down the pros and cons.

## WordPress Advantages

- **Quick Setup**: Launch in hours, not weeks
- **Cost-Effective**: Lower development costs
- **Plugins**: Thousands of extensions available
- **Community**: Massive support community

## Custom Development Advantages

- **Flexibility**: Complete control over features
- **Performance**: Optimized for your needs
- **Scalability**: Built to grow with you
- **Security**: No common vulnerabilities

## When to Choose WordPress

- Blog or content-focused site
- Limited budget
- Need to launch quickly
- Standard functionality requirements

## When to Choose Custom

- Unique business requirements
- Complex functionality
- High-traffic applications
- Maximum performance needed

## Conclusion

Both options have their place. Consider your budget, timeline, and requirements carefully.`,
                category: 'Web Development',
                tags: ['wordpress', 'development', 'cms', 'comparison'],
                author: admin._id,
                image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800',
                status: 'published',
                readTime: '7 min read',
                publishedAt: new Date('2024-01-05T09:00:00')
            },
            {
                title: 'Top 10 Security Best Practices for Your Website',
                slug: 'top-10-security-best-practices',
                excerpt: 'Essential security measures every website owner should implement to protect their site and users.',
                content: `# Protect Your Website

Website security is not optional. Here are the top 10 practices to keep your site secure.

## 1. Use Strong Passwords
- Minimum 12 characters
- Mix of letters, numbers, symbols
- Use a password manager

## 2. Keep Software Updated
- Update CMS regularly
- Patch security vulnerabilities
- Update plugins and themes

## 3. Implement SSL/HTTPS
- Encrypt data in transit
- Build user trust
- Improve SEO

## 4. Regular Backups
- Daily automated backups
- Store offsite
- Test restoration process

## 5. Use Web Application Firewall
- Filter malicious traffic
- Block common attacks
- Monitor threats

## 6. Limit Login Attempts
- Prevent brute force attacks
- Implement CAPTCHA
- Use two-factor authentication

## 7. Secure File Uploads
- Validate file types
- Scan for malware
- Store outside web root

## 8. Database Security
- Use prepared statements
- Limit database permissions
- Regular security audits

## 9. Monitor Activity
- Track login attempts
- Monitor file changes
- Set up alerts

## 10. Security Headers
- Content Security Policy
- X-Frame-Options
- X-XSS-Protection

Stay vigilant and keep your website secure!`,
                category: 'Security',
                tags: ['security', 'best practices', 'protection', 'cybersecurity'],
                author: admin._id,
                image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',
                status: 'published',
                readTime: '10 min read',
                publishedAt: new Date('2024-01-03T11:00:00')
            },
            {
                title: 'How to Choose the Right Hosting Plan for Your Business',
                slug: 'choose-right-hosting-plan-business',
                excerpt: 'A practical guide to selecting the perfect hosting plan based on your business needs and growth plans.',
                content: `# Finding Your Perfect Hosting Match

Choosing the right hosting plan is crucial for your business success. Here's how to make the right choice.

## Assess Your Needs

### Traffic Volume
- Small site: 1,000-10,000 visitors/month
- Medium site: 10,000-100,000 visitors/month
- Large site: 100,000+ visitors/month

### Storage Requirements
- Basic blog: 5-10 GB
- Business site: 20-50 GB
- E-commerce: 50-200 GB

### Technical Requirements
- Programming languages needed
- Database requirements
- Email hosting needs

## Plan Comparison

### Starter Plan
**Best for:**
- Personal blogs
- Portfolio sites
- Small business sites

**Features:**
- 10 GB storage
- Basic support
- Free SSL

### Professional Plan
**Best for:**
- Growing businesses
- Agency websites
- Multiple sites

**Features:**
- 50 GB storage
- Priority support
- Advanced features

### Enterprise Plan
**Best for:**
- High-traffic sites
- E-commerce stores
- Mission-critical applications

**Features:**
- 200 GB storage
- 24/7 phone support
- Dedicated resources

## Growth Considerations

Plan for 6-12 months ahead:
- Expected traffic growth
- Feature requirements
- Budget constraints

## Conclusion

Start with what you need now, but choose a host that can grow with you!`,
                category: 'Hosting',
                tags: ['hosting', 'business', 'guide', 'planning'],
                author: admin._id,
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
                status: 'draft',
                readTime: '9 min read'
            }
        ]);
        console.log(`✓ Created ${blogPosts.length} blog posts (${blogPosts.filter(p => p.status === 'published').length} published)\n`);

        // ========== SUMMARY ==========
        console.log('\n' + '='.repeat(60));
        console.log('✅ DATABASE SEEDED SUCCESSFULLY!');
        console.log('='.repeat(60));
        console.log('\n📊 Summary:');
        console.log(`   • ${pricingPlans.length} Pricing Plans`);
        console.log(`   • ${testimonials.length} Testimonials (${testimonials.filter(t => t.approved).length} approved)`);
        console.log(`   • ${faqs.length} FAQs`);
        console.log(`   • ${partners.length} Partners`);
        console.log(`   • ${contacts.length} Contact Submissions`);
        console.log(`   • ${blogPosts.length} Blog Posts (${blogPosts.filter(p => p.status === 'published').length} published)`);

        console.log('\n🔐 Admin Login Credentials:');
        console.log('   Email: admin@example.com');
        console.log('   Password: admin123');

        console.log('\n🌐 Access Points:');
        console.log('   • Admin Panel: http://localhost:5174/admin');
        console.log('   • API Server: http://localhost:5000/api');

        console.log('\n' + '='.repeat(60) + '\n');

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
