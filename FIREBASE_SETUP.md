# 🔥 Firebase Setup Guide

Follow these steps to connect your restaurant menu website to Firebase:

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name (e.g., "restaurant-menu")
4. Click **Continue**
5. Disable Google Analytics (optional) and click **Create project**

## Step 2: Get Firebase Configuration

1. In your Firebase project, click the **Web icon** (</>) to add a web app
2. Register your app with a nickname (e.g., "Restaurant Menu Web")
3. Copy the **firebaseConfig** object shown
4. Open `firebase-config.js` in your project
5. Replace the placeholder values with your actual Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};
```

## Step 3: Enable Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select a location close to your users
5. Click **Enable**

### Security Rules (for testing):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **Important**: Change security rules for production!

## Step 4: Enable Firebase Storage

1. Go to **Build** → **Storage**
2. Click **Get started**
3. Choose **Start in test mode**
4. Click **Done**

### Storage Rules (for testing):
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

## Step 5: Update Project Files

Replace the script files in your HTML:

### For `admin.html`:
Change this line:
```html
<script src="admin.js"></script>
```
To:
```html
<script src="admin-firebase.js"></script>
```

### For `index.html`:
Change this line:
```html
<script src="script.js"></script>
```
To:
```html
<script src="script-firebase.js"></script>
```

## Step 6: Deploy to Vercel

1. Push your code to GitHub:
```bash
git add .
git commit -m "Add Firebase integration"
git push origin main
```

2. Go to [Vercel](https://vercel.com)
3. Click **"New Project"**
4. Import your GitHub repository
5. Click **Deploy**

## That's it! 🎉

Your website is now connected to Firebase and ready to use on Vercel!

### What Firebase Gives You:
- ✅ Real-time database that works from any device
- ✅ Image storage in the cloud
- ✅ Data persists forever (not just in browser)
- ✅ All devices see the same data
- ✅ Free tier: 50K reads/day, 20K writes/day, 1GB storage

### Admin Panel Access:
- Add `/admin.html` to your URL to access the admin panel
- Example: `https://your-site.vercel.app/admin.html`

### Need Help?
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vercel Documentation](https://vercel.com/docs)

---

## Alternative: Keep Using localStorage

If you don't want to use Firebase yet, you can keep the original files:
- Keep using `admin.js` and `script.js` (they use localStorage)
- Data will be stored in browser only
- Good for testing, but not for production
