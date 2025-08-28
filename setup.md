# 🏕️ Camp Explorer Setup Guide

Follow these steps to get your camp management system up and running!

## 📋 Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] npm or yarn package manager
- [ ] Git repository cloned
- [ ] Firebase account created

## 🚀 Step-by-Step Setup

### 1. Project Setup
```bash
# Navigate to project directory
cd camp_website

# Install dependencies
npm install

# Verify installation
npm run dev
```

### 2. Firebase Project Creation

#### Create New Firebase Project
1. Visit [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name (e.g., "Camp Explorer")
4. Choose whether to enable Google Analytics
5. Click "Create project"

#### Enable Authentication
1. In your Firebase project, click "Authentication" in the left sidebar
2. Click "Get started"
3. Click "Sign-in method" tab
4. Enable "Email/Password" provider
5. Click "Save"

#### Create Firestore Database
1. Click "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" (we'll secure it later)
4. Select a location close to your users
5. Click "Enable"

#### Get Project Configuration
1. Click the gear icon (⚙️) next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps" section
4. Click the web app icon (</>)
5. Register app with a nickname (e.g., "Camp Explorer Web")
6. Copy the configuration object

### 3. Environment Configuration

#### Create Environment File
Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

#### Update Firebase Configuration
Replace the values in `src/lib/firebase.js` with your actual Firebase credentials.

### 4. Create Admin User

#### Add User to Firebase
1. Go to "Authentication" → "Users"
2. Click "Add user"
3. Enter email: `admin@campexplorer.com`
4. Enter password: `admin123` (or your preferred password)
5. Click "Add user"

### 5. Secure Firestore Rules

#### Update Security Rules
1. Go to "Firestore Database" → "Rules"
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /participants/{document} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click "Publish"

### 6. Test the Application

#### Start Development Server
```bash
npm run dev
```

#### Test Features
1. **Home Page**: Visit http://localhost:3000
2. **Registration**: Click "Register Participant" and fill out the form
3. **Login**: Click "Admin Login" and use your Firebase credentials
4. **Dashboard**: After login, you should see the admin dashboard

## 🔧 Troubleshooting

### Common Issues

#### Firebase Connection Error
- Verify environment variables are correct
- Check Firebase project is active
- Ensure Firestore is enabled

#### Authentication Issues
- Verify email/password authentication is enabled
- Check user exists in Firebase Authentication
- Clear browser cache and cookies

#### Database Permission Denied
- Verify Firestore rules are published
- Check rules allow authenticated users
- Ensure user is properly logged in

### Debug Steps
1. Check browser console for errors
2. Verify Firebase configuration in Network tab
3. Check Firebase console for authentication logs
4. Verify environment variables are loaded

## 📱 Testing Checklist

- [ ] Home page loads correctly
- [ ] Navigation works on mobile and desktop
- [ ] Registration form validates input
- [ ] Form submission creates Firestore document
- [ ] Admin login works with Firebase credentials
- [ ] Dashboard displays participant data
- [ ] Search and filter functions work
- [ ] Excel export generates file
- [ ] Edit and delete functions work
- [ ] Responsive design works on all screen sizes

## 🚀 Next Steps

### Production Deployment
1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or your preferred platform
3. Set production environment variables
4. Update Firebase security rules for production

### Customization
1. Modify camp session options in `src/lib/models.js`
2. Update color scheme in `src/app/globals.css`
3. Add custom validation rules
4. Implement additional features

### Security Enhancements
1. Implement role-based access control
2. Add email verification
3. Set up proper Firestore security rules
4. Enable Firebase App Check

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review Firebase documentation
3. Check Next.js documentation
4. Create an issue in the repository

---

**Happy camping! 🏕️✨**
