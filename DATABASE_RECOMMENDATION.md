# Database Selection for SheetsFlow AI

## Recommendation: **Firestore (Google Cloud Firebase)**

### Why Firebase Firestore? ✅

**Best Fit for SheetsFlow AI:**

1. **Real-time Sync** - Perfect for collaborative spreadsheets
   - Multiple users editing simultaneously
   - Real-time data updates across clients
   - Perfect for live collaboration features

2. **Scalability** - Grows with your app
   - Automatic scaling
   - No server management needed
   - Pay only for what you use

3. **Authentication** - Built-in with Firebase Auth
   - User login/signup included
   - OAuth integration (Google, GitHub, etc.)
   - Session management

4. **Google Integration** - Same ecosystem as Gemini API
   - Already using Google Gemini for AI
   - Seamless integration
   - Single authentication flow

5. **Security** - Enterprise-grade
   - Firestore Security Rules
   - Field-level encryption
   - User-based access control

6. **Free Tier** - Great for startups
   - 1 GB storage free
   - 50K reads/day
   - 20K writes/day
   - Perfect for early development

## Database Structure for SheetsFlow

```json
{
  "users": {
    "user_id": {
      "email": "user@example.com",
      "name": "John Doe",
      "avatar": "avatar_url",
      "createdAt": "timestamp",
      "plan": "free|pro|enterprise"
    }
  },
  
  "workspaces": {
    "workspace_id": {
      "name": "Q1 Expenses",
      "ownerId": "user_id",
      "createdAt": "timestamp",
      "updatedAt": "timestamp",
      "collaborators": ["user_id_2", "user_id_3"],
      "isPublic": false,
      "data": {
        "columns": ["Date", "Description", "Amount"],
        "rows": [["2026-03-13", "Groceries", "$50"]],
        "tabs": ["Expenses", "Summary"],
        "activeTab": "Expenses"
      },
      "metadata": {
        "aiProcessing": false,
        "lastAIProcess": "timestamp",
        "source": "text|file|manual"
      }
    }
  },
  
  "processedData": {
    "request_id": {
      "userId": "user_id",
      "input": "raw text or filename",
      "output": {
        "columns": [...],
        "rows": [...],
        "suggestedTabs": [...]
      },
      "status": "success|processing|error",
      "timestamp": "timestamp"
    }
  }
}
```

## Implementation Steps

### Step 1: Set Up Firebase Project

```bash
# Install Firebase Admin SDK for backend
npm install firebase-admin

# Install Firebase SDK for frontend
npm install firebase
```

### Step 2: Initialize Firebase in Backend

Create `backend/src/config/firebase.ts`:

```typescript
import * as admin from 'firebase-admin';
import * as dotenv from 'dotenv';

dotenv.config();

const serviceAccountKey = JSON.parse(
  process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '{}'
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccountKey),
  databaseURL: process.env.FIREBASE_DATABASE_URL,
});

export const db = admin.firestore();
export const auth = admin.auth();
export default admin;
```

### Step 3: Initialize Firebase in Frontend

Create `src/config/firebase.ts`:

```typescript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
```

### Step 4: Update Environment Variables

`.env.local` (Frontend):
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_URL=http://localhost:5000/api
```

`backend/.env`:
```
GEMINI_API_KEY=your_gemini_key
FIREBASE_SERVICE_ACCOUNT_KEY='{"type":"service_account",...}'
FIREBASE_DATABASE_URL=https://your_project.firebaseio.com
PORT=5000
NODE_ENV=development
```

### Step 5: Create API Endpoints for Workspace Operations

```typescript
// backend/src/routes/workspaces.ts

import { Router } from 'express';
import { db } from '../config/firebase';

const router = Router();

// Get user workspaces
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const snapshot = await db
      .collection('workspaces')
      .where('ownerId', '==', userId)
      .get();
    
    const workspaces = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    
    res.json(workspaces);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save workspace
router.post('/', async (req, res) => {
  try {
    const { userId, name, data } = req.body;
    
    const docRef = await db.collection('workspaces').add({
      ownerId: userId,
      name,
      data,
      createdAt: new Date(),
      updatedAt: new Date(),
      collaborators: [],
      isPublic: false,
    });
    
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update workspace
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = req.body;
    
    await db.collection('workspaces').doc(id).update({
      data,
      updatedAt: new Date(),
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
```

## Alternative Database Options

### 1. **PostgreSQL** (More Control)
- Best for: Complex queries, traditional relational data
- Trade-off: Need to manage own server
- Cost: Moderate
- Hosting: Heroku, Railway, DigitalOcean

```sql
-- Example schema
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  name VARCHAR,
  created_at TIMESTAMP
);

CREATE TABLE workspaces (
  id UUID PRIMARY KEY,
  owner_id UUID REFERENCES users(id),
  name VARCHAR,
  data JSONB,
  created_at TIMESTAMP
);
```

### 2. **MongoDB** (Flexibility)
- Best for: Semi-structured data, rapid development
- Trade-off: More storage, eventual consistency
- Cost: Moderate
- Hosting: MongoDB Atlas (cloud)

```javascript
// MongoDB schema example
db.workspaces.insertOne({
  _id: ObjectId(),
  ownerId: ObjectId(),
  name: "Q1 Expenses",
  data: {
    columns: ["Date", "Description", "Amount"],
    rows: [[...], [...]],
    tabs: ["Expenses", "Summary"]
  },
  createdAt: new Date()
});
```

### 3. **Supabase** (PostgreSQL + Real-time)
- Best for: PostgreSQL + real-time features + Auth
- Trade-off: Newer service, less mature
- Cost: Moderate
- Similar to: Firebase but with SQL

## Comparison Table

| Feature | Firestore | PostgreSQL | MongoDB | Supabase |
|---------|-----------|-----------|---------|----------|
| Real-time | ✅ Built-in | ❌ Need WebSocket | ❌ Need WebSocket | ✅ Built-in |
| Authentication | ✅ Built-in | ❌ External | ❌ External | ✅ Built-in |
| Free Tier | ✅ Generous | ✅ Limited | ✅ Limited | ✅ Generous |
| Scalability | ✅ Automatic | ⚠️ Manual | ✅ Automatic | ✅ Automatic |
| Complexity | ✅ Simple | ⚠️ Medium | ⚠️ Medium | ⚠️ Medium |
| Cost | ✅ Pay-as-you-go | ⚠️ Fixed | ✅ Pay-as-you-go | ⚠️ Fixed |
| Setup Time | ✅ 5 mins | ⚠️ 1 hour | ⚠️ 1 hour | ⚠️ 30 mins |

## Recommendation: **Use Firestore** ✅

**For SheetsFlow AI, I recommend Firestore because:**

1. ✅ Zero setup overhead - works out of the box
2. ✅ Real-time collaboration - built in
3. ✅ Free tier covers MVP development
4. ✅ Integrates with Google Gemini
5. ✅ Includes authentication
6. ✅ Scales automatically
7. ✅ Easy to migrate to PostgreSQL later if needed

## Next Steps

1. **Create Firebase Project**: https://console.firebase.google.com
2. **Enable Firestore Database** in Firebase Console
3. **Enable Authentication** (Email/Password + Google)
4. **Get service account key** from Firebase Console
5. **Install Firebase SDKs** (as shown above)
6. **Create database helper functions**
7. **Update API endpoints** to use Firestore
8. **Implement authentication** in frontend and backend

---

**Ready to set up Firestore? Let me know and I'll implement it!** 🚀
