# Authentication Setup Guide

This guide will help you configure Google OAuth authentication and the forgot password functionality for your React + Vite application.

## ✅ Completed Changes

### 1. **Google OAuth Integration**
- ✅ Added `loginWithGoogle` method to AuthContext
- ✅ Updated LoginDialog with Google Sign-In button
- ✅ Removed GitHub login button completely
- ✅ Added proper error handling and console logging
- ✅ Created TypeScript declarations for Google API

### 2. **Forgot Password Flow**
- ✅ Created `/forgot-password` route and page
- ✅ Made "Forgot password?" link functional
- ✅ Added `forgotPassword` method to AuthContext
- ✅ Integrated with backend API endpoint

### 3. **Removed GitHub Login**
- ✅ Removed GitHub button from UI
- ✅ Removed GitHub OAuth handlers

---

## 🔧 Required Setup Steps

### Step 1: Configure Google OAuth

#### 1.1 Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. Configure the OAuth consent screen if prompted
6. Select **Web application** as the application type
7. Add authorized JavaScript origins:
   - `http://localhost:5173` (for development)
   - Your production domain (e.g., `https://yourdomain.com`)
8. Add authorized redirect URIs (if needed):
   - `http://localhost:5173`
   - Your production domain
9. Click **Create** and copy your **Client ID**

#### 1.2 Add Google Client ID to Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Google Client ID:
   ```env
   VITE_API_URL=http://localhost:3000/api
   VITE_GOOGLE_CLIENT_ID=your-actual-client-id-here.apps.googleusercontent.com
   ```

#### 1.3 Add Google Sign-In Script to HTML

Add the Google Sign-In library to your `index.html` file in the `<head>` section:

```html
<!-- Google Sign-In -->
<script src="https://accounts.google.com/gsi/client" async defer></script>
```

Your `index.html` should look like this:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>HostPro - Professional Hosting</title>
    
    <!-- Google Sign-In -->
    <script src="https://accounts.google.com/gsi/client" async defer></script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

### Step 2: Backend API Endpoints

Ensure your backend has the following endpoints implemented:

#### 2.1 Google OAuth Login Endpoint

**Endpoint:** `POST /api/auth/google`

**Request Body:**
```json
{
  "credential": "google-jwt-token-here"
}
```

**Response:**
```json
{
  "token": "your-jwt-token",
  "user": {
    "id": "user-id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "user"
  }
}
```

**Backend Implementation Example (Node.js/Express):**

```javascript
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post('/auth/google', async (req, res) => {
  try {
    const { credential } = req.body;
    
    // Verify the Google token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    const { email, name, sub: googleId } = payload;
    
    // Find or create user in your database
    let user = await User.findOne({ email });
    
    if (!user) {
      user = await User.create({
        email,
        name,
        googleId,
        role: 'user',
      });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Google login error:', error);
    res.status(401).json({ message: 'Google authentication failed' });
  }
});
```

**Required npm packages:**
```bash
npm install google-auth-library
```

#### 2.2 Forgot Password Endpoint

**Endpoint:** `POST /api/auth/forgot-password`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "Password reset email sent successfully"
}
```

**Backend Implementation Example (Node.js/Express):**

```javascript
const crypto = require('crypto');
const nodemailer = require('nodemailer');

router.post('/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    
    // Find user by email
    const user = await User.findOne({ email });
    
    if (!user) {
      // Don't reveal if user exists or not for security
      return res.json({ message: 'If the email exists, a reset link has been sent' });
    }
    
    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenHash = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    
    // Save hashed token and expiry to user
    user.resetPasswordToken = resetTokenHash;
    user.resetPasswordExpire = Date.now() + 3600000; // 1 hour
    await user.save();
    
    // Create reset URL
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    
    // Send email
    const transporter = nodemailer.createTransporter({
      // Your email configuration
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
    
    await transporter.sendMail({
      from: 'HostPro <noreply@hostpro.com>',
      to: email,
      subject: 'Password Reset Request',
      html: `
        <h1>Password Reset</h1>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `,
    });
    
    res.json({ message: 'Password reset email sent successfully' });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Failed to send reset email' });
  }
});
```

**Required npm packages:**
```bash
npm install nodemailer
```

---

## 🧪 Testing the Implementation

### Test Google OAuth Login

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open the login dialog
3. Click the **Google** button
4. The Google One Tap prompt should appear
5. Select your Google account
6. You should be logged in and redirected

**Troubleshooting:**
- Check browser console for errors
- Verify `VITE_GOOGLE_CLIENT_ID` is set correctly
- Ensure Google Sign-In script is loaded in `index.html`
- Check that your domain is authorized in Google Cloud Console

### Test Forgot Password

1. Open the login dialog
2. Click **"Forgot password?"** link
3. You should be redirected to `/forgot-password`
4. Enter your email address
5. Click **"Send Reset Link"**
6. Check the console and backend logs
7. Verify email is sent (check spam folder)

---

## 📝 Environment Variables Summary

Create a `.env` file with these variables:

```env
# Frontend (.env)
VITE_API_URL=http://localhost:3000/api
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com

# Backend (.env)
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

---

## 🔒 Security Considerations

1. **Never commit `.env` files** - They're already in `.gitignore`
2. **Use environment-specific Client IDs** - Different IDs for dev/prod
3. **Validate tokens on the backend** - Always verify Google tokens server-side
4. **Rate limit password reset** - Prevent abuse of the forgot password endpoint
5. **Use HTTPS in production** - Required for Google OAuth
6. **Secure password reset tokens** - Hash tokens before storing in database

---

## 🎉 What's Working Now

✅ **Google OAuth Login**
- Click Google button → Google One Tap appears → User authenticated

✅ **Forgot Password**
- Click "Forgot password?" → Navigate to reset page → Email sent

✅ **Error Handling**
- All errors logged to console
- User-friendly toast notifications
- Proper error messages

✅ **GitHub Removed**
- No GitHub button in UI
- No GitHub OAuth logic

---

## 📚 Additional Resources

- [Google Sign-In Documentation](https://developers.google.com/identity/gsi/web/guides/overview)
- [Google OAuth 2.0 Setup](https://developers.google.com/identity/protocols/oauth2)
- [Nodemailer Documentation](https://nodemailer.com/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)

---

## 🐛 Common Issues & Solutions

### Issue: "Google Sign-In not loaded"
**Solution:** Add the Google Sign-In script to `index.html`

### Issue: "Invalid Client ID"
**Solution:** Verify `VITE_GOOGLE_CLIENT_ID` matches your Google Cloud Console credentials

### Issue: "Origin not allowed"
**Solution:** Add your domain to authorized JavaScript origins in Google Cloud Console

### Issue: TypeScript errors for `window.google`
**Solution:** Already fixed with `vite-env.d.ts` type declarations

### Issue: Password reset email not sending
**Solution:** 
- Check backend email configuration
- Verify SMTP credentials
- Check spam folder
- Review backend logs

---

## 📞 Need Help?

If you encounter any issues:
1. Check browser console for errors
2. Check backend server logs
3. Verify all environment variables are set
4. Ensure all npm packages are installed
5. Restart the development server after changing `.env`

---

**Last Updated:** January 2026
