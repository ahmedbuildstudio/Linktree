# Linktree Clone - Deployment Guide

## Fixes Applied

### 1. Navbar Localhost Link ✅
- Changed `http://localhost:3000/` to `/` in Navbar.js

### 2. Removed Missing Assets ✅
- Removed references to `joystick.png` and `headphones.png` from Linktree.js

### 3. Simplified MongoDB Connection ✅
- Removed custom DNS resolver from lib/mongodb.js
- Now uses standard MongoDB driver connection

### 4. Updated Environment Variables ✅
- Updated MongoDB password to `ahmedcs50x`
- Removed unused `NEXT_PUBLIC_HOST`
- Updated database name to `bittree`
- Added proper query parameters

---

## MongoDB Atlas Setup

1. **Network Access**: Add `0.0.0.0/0` to allow connections from anywhere
   - Go to MongoDB Atlas → Security → Network Access → Add IP Address
   - Click "Allow Access From Anywhere" (adds 0.0.0.0/0)

2. **Database User**: Ensure user `ranaahmadranaahmad741_db_user` has password `ahmedcs50x`

3. **Database & Collection**: 
   - Database: `bittree`
   - Collection: `links`

---

## Vercel Deployment Steps

### 1. Add Environment Variables
Go to Vercel Dashboard → Settings → Environment Variables:

| Key | Value |
|-----|-------|
| MONGODB_URI | `mongodb+srv://ranaahmadranaahmad741_db_user:ahmedcs50x@cluster0.ssrjpmp.mongodb.net/bittree?retryWrites=true&w=majority` |

### 2. Connect GitHub Repository
- Go to Vercel Dashboard → Add New Project
- Select your GitHub repository
- Vercel will auto-detect Next.js configuration
- Click Deploy

### 3. Test the Application
After deployment:
- Visit your site (e.g., https://your-project.vercel.app)
- Create a linktree with a handle
- Verify the linktree page loads correctly
- Check MongoDB to ensure data is being saved

---

## Common Issues to Watch For

1. **MongoDB Connection Fails**: 
   - Check that `0.0.0.0/0` is added to Atlas Network Access
   - Verify password is correct in environment variable

2. **Build Errors**:
   - Run `npm run build` locally to check for errors before deploying
   - Fix any TypeScript/ESLint errors

3. **Images Not Loading**:
   - Ensure all images are in the `public/` folder
   - Use absolute paths starting with `/`

---

## Useful Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel
vercel --prod
```
