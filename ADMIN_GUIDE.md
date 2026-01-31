# 🚀 Quick Start Guide - Testing the Admin Panel

## Step 1: Set Up MongoDB

You have two options:

### Option A: MongoDB Atlas (Cloud - Recommended for Vercel)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Create a database user
4. Whitelist all IPs: `0.0.0.0/0`
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### Option B: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Connection string: `mongodb://localhost:27017/hosting-website`

## Step 2: Update Seed Script

Open `seed.js` and update line 4 with your MongoDB connection string:

```javascript
const MONGODB_URI = 'your-mongodb-connection-string-here';
```

## Step 3: Run the Seed Script

```bash
node seed.js
```

This will create:
- ✅ Admin user (admin@example.com / admin123)
- ✅ 3 pricing plans
- ✅ 3 testimonials (1 pending approval)
- ✅ 5 FAQs

## Step 4: Access the Admin Panel

1. Make sure your dev server is running: `npm run dev`
2. Open your browser to: `http://localhost:5173`
3. Click "Get Started" or "Login" button
4. Login with:
   - **Email**: `admin@example.com`
   - **Password**: `admin123`
5. After login, navigate to: `http://localhost:5173/admin`

## Step 5: Test the Admin Panel

### Test Pricing Management
1. Go to **Admin Panel → Pricing Plans**
2. Click "Add Plan" to create a new pricing plan
3. Fill in the form and click "Create Plan"
4. Go back to the homepage (click logo or navigate to `/`)
5. Scroll to the pricing section - you should see your new plan!

### Test Testimonials
1. Go to **Admin Panel → Testimonials**
2. You'll see 1 pending testimonial
3. Click "Approve" to approve it
4. Go to homepage and scroll to testimonials
5. The approved testimonial should now appear in the slider!

### Test FAQs
1. Go to **Admin Panel → FAQs**
2. Click "Add FAQ" to create a new question
3. Fill in the question and answer
4. Go to homepage and scroll to FAQ section
5. Your new FAQ should appear in the accordion!

### Test Contact Form
1. On the homepage, scroll to contact section
2. Fill out and submit the contact form
3. Go to **Admin Panel → Contact Submissions**
4. You should see your submission!
5. Change the status from "New" to "Read" or "Replied"

## 🎯 What You Should See

When you make changes in the admin panel:
- **Pricing**: New/edited plans appear immediately on homepage
- **Testimonials**: Approved testimonials show in the carousel
- **FAQs**: New FAQs appear in the accordion
- **Contact**: All submissions are tracked and manageable

## 🔧 Troubleshooting

### Can't access /admin?
- Make sure you're logged in as admin
- Check that the email is `admin@example.com` (role: admin)

### Changes not reflecting?
- Refresh the homepage
- Check browser console for errors
- Verify the data was saved in admin panel

### MongoDB connection error?
- Verify your connection string is correct
- For Atlas: Check IP whitelist
- For local: Ensure MongoDB service is running

## 📱 Next Steps

Once you've tested locally and everything works:
1. Deploy to Vercel
2. Set environment variables in Vercel dashboard
3. Run seed script with production MongoDB URI
4. Access admin at: `https://your-domain.vercel.app/admin`

Enjoy your fully dynamic website! 🎉
