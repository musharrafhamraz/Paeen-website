# Netlify Environment Variables Checklist

## Required Firebase Environment Variables

Make sure you have ALL of these environment variables set in your Netlify dashboard:

### 1. Go to Netlify Dashboard
- Navigate to your site in Netlify
- Go to **Site settings** → **Environment variables**

### 2. Required Variables (ALL must be set)

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. How to Get These Values

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select your project**
3. **Go to Project Settings** (gear icon)
4. **Scroll down to "Your apps" section**
5. **Click on your web app** (or create one if you haven't)
6. **Copy the config values** from the Firebase SDK snippet

### 4. Example Firebase Config
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...", // NEXT_PUBLIC_FIREBASE_API_KEY
  authDomain: "your-project.firebaseapp.com", // NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
  projectId: "your-project", // NEXT_PUBLIC_FIREBASE_PROJECT_ID
  storageBucket: "your-project.appspot.com", // NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "123456789", // NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
  appId: "1:123456789:web:abc123" // NEXT_PUBLIC_FIREBASE_APP_ID
};
```

### 5. Important Notes

- **All variables must start with `NEXT_PUBLIC_`** for Next.js to expose them to the client
- **No spaces around the `=` sign** in Netlify
- **Values should not be quoted** in Netlify
- **Redeploy after adding variables** - Netlify will automatically trigger a new deployment

### 6. Testing

After setting the variables:
1. **Redeploy your site** (Netlify will do this automatically)
2. **Go to your dashboard** (`/dashboard`)
3. **Check the Firebase Debug component** - it will show you if all variables are set correctly
4. **Check browser console** for any Firebase initialization errors

### 7. Common Issues

- **Missing variables**: The debug component will show which ones are missing
- **Wrong values**: Double-check you copied the correct values from Firebase
- **CORS issues**: Make sure your Firebase project allows your Netlify domain
- **Firestore rules**: Ensure your Firestore security rules allow read/write access

### 8. Firebase Security Rules

Make sure your Firestore security rules allow access. For testing, you can temporarily use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**⚠️ Warning**: The above rules allow full access. For production, implement proper authentication and authorization rules.
